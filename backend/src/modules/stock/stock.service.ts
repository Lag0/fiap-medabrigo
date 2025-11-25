import { medicineRepository } from '@/modules/medicine/medicine.repository'
import { shelterRepository } from '@/modules/shelter/shelter.repository'
import { stockRepository } from './stock.repository'
import type { CreateStockInput, UpdateStockInput } from './stock.schema'

export const stockService = {
  async getByShelterId(shelterId: string) {
    // Verify shelter exists
    const shelter = await shelterRepository.findById(shelterId)
    if (!shelter) {
      throw new Error('Abrigo não encontrado')
    }
    return stockRepository.findByShelterId(shelterId)
  },

  async addToStock(shelterId: string, data: CreateStockInput) {
    // Verify shelter exists
    const shelter = await shelterRepository.findById(shelterId)
    if (!shelter) {
      throw new Error('Abrigo não encontrado')
    }

    // Verify medicine exists
    const medicine = await medicineRepository.findById(data.medicineId)
    if (!medicine) {
      throw new Error('Medicamento não encontrado')
    }

    // Check if already exists in stock
    const existing = await stockRepository.findByShelterAndMedicine(
      shelterId,
      data.medicineId,
    )

    if (existing) {
      // Update quantity instead of creating new
      return stockRepository.update(existing.id, {
        quantity: existing.quantity + data.quantity,
        expiryDate: data.expiryDate,
        lotNumber: data.lotNumber,
      })
    }

    return stockRepository.create({
      shelterId,
      ...data,
    })
  },

  async updateStock(itemId: string, data: UpdateStockInput) {
    const item = await stockRepository.findById(itemId)
    if (!item) {
      throw new Error('Item não encontrado no estoque')
    }

    return stockRepository.update(itemId, data)
  },

  async removeFromStock(itemId: string) {
    const item = await stockRepository.delete(itemId)
    if (!item) {
      throw new Error('Item não encontrado no estoque')
    }
    return item
  },
}
