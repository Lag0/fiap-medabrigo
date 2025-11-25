import { z } from 'zod'

export const createMedicineSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(255),
  description: z.string().optional(),
  categoryId: z.string().uuid().optional(),
  requiresPrescription: z.boolean().optional(),
})

export const updateMedicineSchema = createMedicineSchema.partial()

export const medicineParamsSchema = z.object({
  id: z.string().uuid(),
})

export const medicineQuerySchema = z.object({
  categoryId: z.string().uuid().optional(),
  name: z.string().optional(),
})

export type CreateMedicineInput = z.infer<typeof createMedicineSchema>
export type UpdateMedicineInput = z.infer<typeof updateMedicineSchema>
export type MedicineQuery = z.infer<typeof medicineQuerySchema>
