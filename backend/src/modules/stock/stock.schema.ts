import { z } from 'zod'

export const createStockSchema = z.object({
  medicineId: z.string().uuid(),
  quantity: z.coerce.number().int().min(0),
  expiryDate: z.string().optional(),
  lotNumber: z.string().max(50).optional(),
})

export const updateStockSchema = z.object({
  quantity: z.coerce.number().int().min(0).optional(),
  expiryDate: z.string().optional(),
  lotNumber: z.string().max(50).optional(),
})

export const stockParamsSchema = z.object({
  id: z.string().uuid(),
  itemId: z.string().uuid().optional(),
})

export type CreateStockInput = z.infer<typeof createStockSchema>
export type UpdateStockInput = z.infer<typeof updateStockSchema>
