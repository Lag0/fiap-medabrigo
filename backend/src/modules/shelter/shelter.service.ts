import { calculateDistance } from '@/utils/geo'
import { shelterRepository } from './shelter.repository'
import type {
  CreateShelterInput,
  ShelterQuery,
  UpdateShelterInput,
} from './shelter.schema'

export const shelterService = {
  async getAll(query: ShelterQuery) {
    const shelters =
      query.active === 'true'
        ? await shelterRepository.findActive()
        : await shelterRepository.findAll()

    // If lat/lng provided, calculate distance and filter by radius
    if (query.lat !== undefined && query.lng !== undefined) {
      const sheltersWithDistance = shelters.map((shelter) => ({
        ...shelter,
        distance_km: calculateDistance(
          query.lat,
          query.lng,
          Number(shelter.latitude),
          Number(shelter.longitude),
        ),
      }))

      // Sort by distance
      sheltersWithDistance.sort((a, b) => a.distance_km - b.distance_km)

      // Filter by radius if provided
      if (query.radius) {
        return sheltersWithDistance.filter((s) => s.distance_km <= query.radius)
      }

      return sheltersWithDistance
    }

    return shelters
  },

  async getById(id: string) {
    const shelter = await shelterRepository.findById(id)
    if (!shelter) {
      throw new Error('Abrigo não encontrado')
    }
    return shelter
  },

  async create(data: CreateShelterInput) {
    return shelterRepository.create({
      ...data,
      latitude: String(data.latitude),
      longitude: String(data.longitude),
    })
  },

  async update(id: string, data: UpdateShelterInput) {
    const updateData: Record<string, unknown> = { ...data }
    if (data.latitude !== undefined) {
      updateData.latitude = String(data.latitude)
    }
    if (data.longitude !== undefined) {
      updateData.longitude = String(data.longitude)
    }

    const shelter = await shelterRepository.update(id, updateData)
    if (!shelter) {
      throw new Error('Abrigo não encontrado')
    }
    return shelter
  },

  async delete(id: string) {
    const shelter = await shelterRepository.delete(id)
    if (!shelter) {
      throw new Error('Abrigo não encontrado')
    }
    return shelter
  },
}
