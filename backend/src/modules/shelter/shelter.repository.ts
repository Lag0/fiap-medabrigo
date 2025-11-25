import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { type NewShelter, shelters } from '@/db/schema'

export const shelterRepository = {
  async findAll() {
    return db.select().from(shelters).orderBy(shelters.name)
  },

  async findActive() {
    return db
      .select()
      .from(shelters)
      .where(eq(shelters.isActive, true))
      .orderBy(shelters.name)
  },

  async findById(id: string) {
    const result = await db.select().from(shelters).where(eq(shelters.id, id))
    return result[0] || null
  },

  async create(data: NewShelter) {
    const result = await db.insert(shelters).values(data).returning()
    return result[0]
  },

  async update(id: string, data: Partial<NewShelter>) {
    const result = await db
      .update(shelters)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(shelters.id, id))
      .returning()
    return result[0] || null
  },

  async delete(id: string) {
    const result = await db
      .delete(shelters)
      .where(eq(shelters.id, id))
      .returning()
    return result[0] || null
  },
}
