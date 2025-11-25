import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { createStockSchema, updateStockSchema } from './stock.schema'
import { stockService } from './stock.service'

// Params schemas
const shelterIdParamsSchema = z.object({
  id: z.string().uuid(),
})

const stockItemParamsSchema = z.object({
  id: z.string().uuid(),
  itemId: z.string().uuid(),
})

// Response schemas
const stockItemResponseSchema = z.object({
  id: z.string().uuid(),
  shelterId: z.string().uuid(),
  medicineId: z.string().uuid(),
  quantity: z.number().int(),
  expiryDate: z.coerce.string().nullable(),
  lotNumber: z.string().nullable(),
  updatedAt: z.coerce.string(),
  medicine: z.object({
    id: z.string().uuid(),
    name: z.string(),
    description: z.string().nullable(),
    requiresPrescription: z.boolean(),
  }),
  category: z.object({
    id: z.string().uuid().nullable(),
    name: z.string().nullable(),
  }),
})

const stockArraySchema = z.array(stockItemResponseSchema)

const errorResponseSchema = z.object({
  message: z.string(),
})

export async function stockController(app: FastifyInstance) {
  // GET /shelters/:id/stock - Lista estoque de um abrigo
  app.get(
    '/shelters/:id/stock',
    {
      schema: {
        tags: ['Stock'],
        summary: 'Lista estoque de medicamentos de um abrigo',
        params: shelterIdParamsSchema,
        response: {
          200: stockArraySchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      try {
        return await stockService.getByShelterId(id)
      } catch {
        return reply.status(404).send({ message: 'Abrigo não encontrado' })
      }
    },
  )

  // POST /shelters/:id/stock - Adiciona medicamento ao estoque
  app.post(
    '/shelters/:id/stock',
    {
      schema: {
        tags: ['Stock'],
        summary: 'Adiciona medicamento ao estoque do abrigo',
        params: shelterIdParamsSchema,
        body: createStockSchema,
        response: {
          201: stockItemResponseSchema,
          400: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      const data = request.body as z.infer<typeof createStockSchema>
      try {
        const item = await stockService.addToStock(id, data)
        return reply.status(201).send(item)
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Erro ao adicionar ao estoque'
        return reply.status(400).send({ message })
      }
    },
  )

  // PUT /shelters/:id/stock/:itemId - Atualiza item do estoque
  app.put(
    '/shelters/:id/stock/:itemId',
    {
      schema: {
        tags: ['Stock'],
        summary: 'Atualiza quantidade de um item no estoque',
        params: stockItemParamsSchema,
        body: updateStockSchema,
        response: {
          200: stockItemResponseSchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { itemId } = request.params as { id: string; itemId: string }
      const data = request.body as z.infer<typeof updateStockSchema>
      try {
        return await stockService.updateStock(itemId, data)
      } catch {
        return reply.status(404).send({ message: 'Item não encontrado' })
      }
    },
  )

  // DELETE /shelters/:id/stock/:itemId - Remove item do estoque
  app.delete(
    '/shelters/:id/stock/:itemId',
    {
      schema: {
        tags: ['Stock'],
        summary: 'Remove item do estoque',
        params: stockItemParamsSchema,
        response: {
          204: z.null(),
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { itemId } = request.params as { id: string; itemId: string }
      try {
        await stockService.removeFromStock(itemId)
        return reply.status(204).send()
      } catch {
        return reply.status(404).send({ message: 'Item não encontrado' })
      }
    },
  )
}
