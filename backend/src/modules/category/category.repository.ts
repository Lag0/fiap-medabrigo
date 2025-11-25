import { eq } from 'drizzle-orm'
import { db } from '../../db'
import { categories, type NewCategory } from '../../db/schema'

export const categoryRepository = {
  async findAll() {
    return db.select().from(categories).orderBy(categories.name)
  },

  async findById(id: string) {
    const result = await db
      .select()
      .from(categories)
      .where(eq(categories.id, id))
    return result[0] || null
  },

  async create(data: NewCategory) {
    const result = await db.insert(categories).values(data).returning()
    return result[0]
  },

  async update(id: string, data: Partial<NewCategory>) {
    const result = await db
      .update(categories)
      .set(data)
      .where(eq(categories.id, id))
      .returning()
    return result[0] || null
  },

  async delete(id: string) {
    const result = await db
      .delete(categories)
      .where(eq(categories.id, id))
      .returning()
    return result[0] || null
  },
}
