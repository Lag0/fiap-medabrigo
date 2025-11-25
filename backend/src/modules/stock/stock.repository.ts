import { and, eq } from 'drizzle-orm'
import { db } from '@/db'
import {
  categories,
  medicines,
  type NewShelterMedicine,
  shelterMedicines,
} from '@/db/schema'

export const stockRepository = {
  async findByShelterId(shelterId: string) {
    return db
      .select({
        id: shelterMedicines.id,
        shelterId: shelterMedicines.shelterId,
        medicineId: shelterMedicines.medicineId,
        quantity: shelterMedicines.quantity,
        expiryDate: shelterMedicines.expiryDate,
        lotNumber: shelterMedicines.lotNumber,
        updatedAt: shelterMedicines.updatedAt,
        medicine: {
          id: medicines.id,
          name: medicines.name,
          description: medicines.description,
          requiresPrescription: medicines.requiresPrescription,
        },
        category: {
          id: categories.id,
          name: categories.name,
        },
      })
      .from(shelterMedicines)
      .innerJoin(medicines, eq(shelterMedicines.medicineId, medicines.id))
      .leftJoin(categories, eq(medicines.categoryId, categories.id))
      .where(eq(shelterMedicines.shelterId, shelterId))
      .orderBy(medicines.name)
  },

  async findById(id: string) {
    const result = await db
      .select()
      .from(shelterMedicines)
      .where(eq(shelterMedicines.id, id))
    return result[0] || null
  },

  async findByShelterAndMedicine(shelterId: string, medicineId: string) {
    const result = await db
      .select()
      .from(shelterMedicines)
      .where(
        and(
          eq(shelterMedicines.shelterId, shelterId),
          eq(shelterMedicines.medicineId, medicineId),
        ),
      )
    return result[0] || null
  },

  async create(data: NewShelterMedicine) {
    const result = await db.insert(shelterMedicines).values(data).returning()
    return result[0]
  },

  async update(id: string, data: Partial<NewShelterMedicine>) {
    const result = await db
      .update(shelterMedicines)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(shelterMedicines.id, id))
      .returning()
    return result[0] || null
  },

  async delete(id: string) {
    const result = await db
      .delete(shelterMedicines)
      .where(eq(shelterMedicines.id, id))
      .returning()
    return result[0] || null
  },
}
