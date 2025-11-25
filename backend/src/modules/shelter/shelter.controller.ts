import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import {
  createShelterSchema,
  shelterParamsSchema,
  shelterQuerySchema,
  updateShelterSchema,
} from './shelter.schema'
import { shelterService } from './shelter.service'

// Response schemas
const shelterResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  address: z.string(),
  latitude: z.string(),
  longitude: z.string(),
  capacity: z.number().nullable(),
  phone: z.string().nullable(),
  isActive: z.boolean(),
  createdAt: z.coerce.string(),
  updatedAt: z.coerce.string(),
  distance_km: z.number().optional(),
})

const sheltersArraySchema = z.array(shelterResponseSchema)

const errorResponseSchema = z.object({
  message: z.string(),
})

export async function shelterController(app: FastifyInstance) {
  // GET /shelters - Lista todos os abrigos
  app.get(
    '/shelters',
    {
      schema: {
        tags: ['Shelters'],
        summary: 'Lista todos os abrigos',
        description:
          'Retorna lista de abrigos. Pode filtrar por proximidade usando lat/lng/radius.',
        querystring: shelterQuerySchema,
        response: {
          200: sheltersArraySchema,
        },
      },
    },
    async (request) => {
      const query = request.query as z.infer<typeof shelterQuerySchema>
      return shelterService.getAll(query)
    },
  )

  // GET /shelters/:id - Busca abrigo por ID
  app.get(
    '/shelters/:id',
    {
      schema: {
        tags: ['Shelters'],
        summary: 'Busca abrigo por ID',
        params: shelterParamsSchema,
        response: {
          200: shelterResponseSchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      try {
        return await shelterService.getById(id)
      } catch {
        return reply.status(404).send({ message: 'Abrigo não encontrado' })
      }
    },
  )

  // POST /shelters - Cria novo abrigo
  app.post(
    '/shelters',
    {
      schema: {
        tags: ['Shelters'],
        summary: 'Cria novo abrigo',
        body: createShelterSchema,
        response: {
          201: shelterResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const data = request.body as z.infer<typeof createShelterSchema>
      const shelter = await shelterService.create(data)
      return reply.status(201).send(shelter)
    },
  )

  // PUT /shelters/:id - Atualiza abrigo
  app.put(
    '/shelters/:id',
    {
      schema: {
        tags: ['Shelters'],
        summary: 'Atualiza abrigo',
        params: shelterParamsSchema,
        body: updateShelterSchema,
        response: {
          200: shelterResponseSchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      const data = request.body as z.infer<typeof updateShelterSchema>
      try {
        return await shelterService.update(id, data)
      } catch {
        return reply.status(404).send({ message: 'Abrigo não encontrado' })
      }
    },
  )

  // DELETE /shelters/:id - Remove abrigo
  app.delete(
    '/shelters/:id',
    {
      schema: {
        tags: ['Shelters'],
        summary: 'Remove abrigo',
        params: shelterParamsSchema,
        response: {
          204: z.null(),
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      try {
        await shelterService.delete(id)
        return reply.status(204).send()
      } catch {
        return reply.status(404).send({ message: 'Abrigo não encontrado' })
      }
    },
  )
}
