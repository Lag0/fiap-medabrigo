import { z } from 'zod'

export const createShelterSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(255),
  address: z.string().min(1, 'Endereço é obrigatório').max(500),
  latitude: z.coerce.number().min(-90).max(90),
  longitude: z.coerce.number().min(-180).max(180),
  capacity: z.coerce.number().int().min(0).optional(),
  phone: z.string().max(20).optional(),
  isActive: z.boolean().optional(),
})

export const updateShelterSchema = createShelterSchema.partial()

export const shelterParamsSchema = z.object({
  id: z.string().uuid(),
})

export const shelterQuerySchema = z.object({
  lat: z.coerce.number().min(-90).max(90).optional(),
  lng: z.coerce.number().min(-180).max(180).optional(),
  radius: z.coerce.number().min(0).max(100).optional(),
  active: z.enum(['true', 'false']).optional(),
})

export type CreateShelterInput = z.infer<typeof createShelterSchema>
export type UpdateShelterInput = z.infer<typeof updateShelterSchema>
export type ShelterQuery = z.infer<typeof shelterQuerySchema>
