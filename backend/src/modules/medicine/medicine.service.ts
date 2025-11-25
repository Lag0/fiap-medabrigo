import { medicineRepository } from './medicine.repository'
import type {
  CreateMedicineInput,
  MedicineQuery,
  UpdateMedicineInput,
} from './medicine.schema'

export const medicineService = {
  async getAll(query: MedicineQuery) {
    if (query.name) {
      return medicineRepository.findByName(query.name)
    }
    if (query.categoryId) {
      return medicineRepository.findByCategory(query.categoryId)
    }
    return medicineRepository.findAll()
  },

  async getById(id: string) {
    const medicine = await medicineRepository.findById(id)
    if (!medicine) {
      throw new Error('Medicamento não encontrado')
    }
    return medicine
  },

  async create(data: CreateMedicineInput) {
    return medicineRepository.create(data)
  },

  async update(id: string, data: UpdateMedicineInput) {
    const medicine = await medicineRepository.update(id, data)
    if (!medicine) {
      throw new Error('Medicamento não encontrado')
    }
    return medicine
  },

  async delete(id: string) {
    const medicine = await medicineRepository.delete(id)
    if (!medicine) {
      throw new Error('Medicamento não encontrado')
    }
    return medicine
  },
}
