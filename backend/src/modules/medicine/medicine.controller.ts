import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import {
  createMedicineSchema,
  medicineParamsSchema,
  medicineQuerySchema,
  updateMedicineSchema,
} from './medicine.schema'
import { medicineService } from './medicine.service'

// Response schemas
const medicineResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  categoryId: z.string().uuid().nullable(),
  requiresPrescription: z.boolean(),
  createdAt: z.coerce.string(),
  category: z
    .object({
      id: z.string().uuid(),
      name: z.string(),
    })
    .nullable()
    .optional(),
})

const medicinesArraySchema = z.array(medicineResponseSchema)

const errorResponseSchema = z.object({
  message: z.string(),
})

export async function medicineController(app: FastifyInstance) {
  // GET /medicines - Lista todos os medicamentos
  app.get(
    '/medicines',
    {
      schema: {
        tags: ['Medicines'],
        summary: 'Lista todos os medicamentos',
        description:
          'Retorna lista de medicamentos. Pode filtrar por categoria ou nome.',
        querystring: medicineQuerySchema,
        response: {
          200: medicinesArraySchema,
        },
      },
    },
    async (request) => {
      const query = request.query as z.infer<typeof medicineQuerySchema>
      return medicineService.getAll(query)
    },
  )

  // GET /medicines/:id - Busca medicamento por ID
  app.get(
    '/medicines/:id',
    {
      schema: {
        tags: ['Medicines'],
        summary: 'Busca medicamento por ID',
        params: medicineParamsSchema,
        response: {
          200: medicineResponseSchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      try {
        return await medicineService.getById(id)
      } catch {
        return reply.status(404).send({ message: 'Medicamento não encontrado' })
      }
    },
  )

  // POST /medicines - Cria novo medicamento
  app.post(
    '/medicines',
    {
      schema: {
        tags: ['Medicines'],
        summary: 'Cria novo medicamento',
        body: createMedicineSchema,
        response: {
          201: medicineResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const data = request.body as z.infer<typeof createMedicineSchema>
      const medicine = await medicineService.create(data)
      return reply.status(201).send(medicine)
    },
  )

  // PUT /medicines/:id - Atualiza medicamento
  app.put(
    '/medicines/:id',
    {
      schema: {
        tags: ['Medicines'],
        summary: 'Atualiza medicamento',
        params: medicineParamsSchema,
        body: updateMedicineSchema,
        response: {
          200: medicineResponseSchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      const data = request.body as z.infer<typeof updateMedicineSchema>
      try {
        return await medicineService.update(id, data)
      } catch {
        return reply.status(404).send({ message: 'Medicamento não encontrado' })
      }
    },
  )

  // DELETE /medicines/:id - Remove medicamento
  app.delete(
    '/medicines/:id',
    {
      schema: {
        tags: ['Medicines'],
        summary: 'Remove medicamento',
        params: medicineParamsSchema,
        response: {
          204: z.null(),
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      try {
        await medicineService.delete(id)
        return reply.status(204).send()
      } catch {
        return reply.status(404).send({ message: 'Medicamento não encontrado' })
      }
    },
  )
}
