import { eq, ilike } from 'drizzle-orm'
import { db } from '@/db'
import { categories, medicines, type NewMedicine } from '@/db/schema'

export const medicineRepository = {
  async findAll() {
    return db
      .select({
        id: medicines.id,
        name: medicines.name,
        description: medicines.description,
        categoryId: medicines.categoryId,
        requiresPrescription: medicines.requiresPrescription,
        createdAt: medicines.createdAt,
        category: {
          id: categories.id,
          name: categories.name,
        },
      })
      .from(medicines)
      .leftJoin(categories, eq(medicines.categoryId, categories.id))
      .orderBy(medicines.name)
  },

  async findByCategory(categoryId: string) {
    return db
      .select()
      .from(medicines)
      .where(eq(medicines.categoryId, categoryId))
      .orderBy(medicines.name)
  },

  async findByName(name: string) {
    return db
      .select({
        id: medicines.id,
        name: medicines.name,
        description: medicines.description,
        categoryId: medicines.categoryId,
        requiresPrescription: medicines.requiresPrescription,
        createdAt: medicines.createdAt,
        category: {
          id: categories.id,
          name: categories.name,
        },
      })
      .from(medicines)
      .leftJoin(categories, eq(medicines.categoryId, categories.id))
      .where(ilike(medicines.name, `%${name}%`))
      .orderBy(medicines.name)
  },

  async findById(id: string) {
    const result = await db
      .select({
        id: medicines.id,
        name: medicines.name,
        description: medicines.description,
        categoryId: medicines.categoryId,
        requiresPrescription: medicines.requiresPrescription,
        createdAt: medicines.createdAt,
        category: {
          id: categories.id,
          name: categories.name,
        },
      })
      .from(medicines)
      .leftJoin(categories, eq(medicines.categoryId, categories.id))
      .where(eq(medicines.id, id))
    return result[0] || null
  },

  async create(data: NewMedicine) {
    const result = await db.insert(medicines).values(data).returning()
    return result[0]
  },

  async update(id: string, data: Partial<NewMedicine>) {
    const result = await db
      .update(medicines)
      .set(data)
      .where(eq(medicines.id, id))
      .returning()
    return result[0] || null
  },

  async delete(id: string) {
    const result = await db
      .delete(medicines)
      .where(eq(medicines.id, id))
      .returning()
    return result[0] || null
  },
}
