import { categoryRepository } from './category.repository'
import type {
  CreateCategoryInput,
  UpdateCategoryInput,
} from './category.schema'

export const categoryService = {
  async getAll() {
    return categoryRepository.findAll()
  },

  async getById(id: string) {
    const category = await categoryRepository.findById(id)
    if (!category) {
      throw new Error('Categoria não encontrada')
    }
    return category
  },

  async create(data: CreateCategoryInput) {
    return categoryRepository.create(data)
  },

  async update(id: string, data: UpdateCategoryInput) {
    const category = await categoryRepository.update(id, data)
    if (!category) {
      throw new Error('Categoria não encontrada')
    }
    return category
  },

  async delete(id: string) {
    const category = await categoryRepository.delete(id)
    if (!category) {
      throw new Error('Categoria não encontrada')
    }
    return category
  },
}
