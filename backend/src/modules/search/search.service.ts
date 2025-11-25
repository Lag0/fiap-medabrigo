import { and, eq, gt, ilike } from 'drizzle-orm'
import { db } from '@/db'
import { categories, medicines, shelterMedicines, shelters } from '@/db/schema'
import { calculateDistance } from '@/utils/geo'

interface SearchParams {
  name?: string
  lat: number
  lng: number
  radius?: number
}

interface SearchResult {
  shelter: {
    id: string
    name: string
    address: string
    phone: string | null
    latitude: string
    longitude: string
    distance_km: number
  }
  medicine: {
    id: string
    name: string
    description: string | null
    requiresPrescription: boolean
    category: string | null
    quantity_available: number
  }
}

export const searchService = {
  async searchMedicines(params: SearchParams): Promise<SearchResult[]> {
    const { name, lat, lng, radius = 0 } = params

    // Build query
    const query = db
      .select({
        shelterId: shelters.id,
        shelterName: shelters.name,
        shelterAddress: shelters.address,
        shelterPhone: shelters.phone,
        shelterLat: shelters.latitude,
        shelterLng: shelters.longitude,
        shelterActive: shelters.isActive,
        medicineId: medicines.id,
        medicineName: medicines.name,
        medicineDescription: medicines.description,
        medicineRequiresPrescription: medicines.requiresPrescription,
        categoryName: categories.name,
        quantity: shelterMedicines.quantity,
      })
      .from(shelterMedicines)
      .innerJoin(shelters, eq(shelterMedicines.shelterId, shelters.id))
      .innerJoin(medicines, eq(shelterMedicines.medicineId, medicines.id))
      .leftJoin(categories, eq(medicines.categoryId, categories.id))
      .where(
        and(
          eq(shelters.isActive, true),
          gt(shelterMedicines.quantity, 0),
          name ? ilike(medicines.name, `%${name}%`) : undefined,
        ),
      )

    const results = await query

    // Calculate distances and sort by proximity
    // If radius is provided and > 0, filter by it; otherwise return all results
    const resultsWithDistance = results
      .map((row) => ({
        shelter: {
          id: row.shelterId,
          name: row.shelterName,
          address: row.shelterAddress,
          phone: row.shelterPhone,
          latitude: row.shelterLat,
          longitude: row.shelterLng,
          distance_km: calculateDistance(
            lat,
            lng,
            Number(row.shelterLat),
            Number(row.shelterLng),
          ),
        },
        medicine: {
          id: row.medicineId,
          name: row.medicineName,
          description: row.medicineDescription,
          requiresPrescription: row.medicineRequiresPrescription,
          category: row.categoryName,
          quantity_available: row.quantity,
        },
      }))
      .filter((result) =>
        radius > 0 ? result.shelter.distance_km <= radius : true,
      )
      .sort((a, b) => a.shelter.distance_km - b.shelter.distance_km)

    return resultsWithDistance
  },
}
