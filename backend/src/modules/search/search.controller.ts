import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { searchService } from './search.service'

const searchQuerySchema = z.object({
  name: z.string().optional(),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  radius: z.coerce.number().min(0).optional(), // 0 = no limit
})

const searchResultSchema = z.object({
  shelter: z.object({
    id: z.string().uuid(),
    name: z.string(),
    address: z.string(),
    phone: z.string().nullable(),
    latitude: z.string(),
    longitude: z.string(),
    distance_km: z.number(),
  }),
  medicine: z.object({
    id: z.string().uuid(),
    name: z.string(),
    description: z.string().nullable(),
    requiresPrescription: z.boolean(),
    category: z.string().nullable(),
    quantity_available: z.number().int(),
  }),
})

const searchResponseSchema = z.object({
  results: z.array(searchResultSchema),
})

const errorResponseSchema = z.object({
  message: z.string(),
  errors: z.string().optional(),
})

export async function searchController(app: FastifyInstance) {
  // GET /search/medicines - Busca medicamentos por proximidade
  app.get(
    '/search/medicines',
    {
      schema: {
        tags: ['Search'],
        summary: 'Busca medicamentos disponíveis por proximidade',
        description:
          'Retorna lista de abrigos com medicamentos disponíveis, ordenados por distância. ' +
          "O parâmetro 'name' filtra por nome do medicamento. " +
          "Os parâmetros 'lat' e 'lng' são obrigatórios para calcular a distância. " +
          "O parâmetro 'radius' define o raio máximo de busca em km (0 ou omitido = sem limite, retorna todos os abrigos).",
        querystring: searchQuerySchema,
        response: {
          200: searchResponseSchema,
          400: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      try {
        const query = request.query as z.infer<typeof searchQuerySchema>
        const results = await searchService.searchMedicines(query)
        return { results }
      } catch (error) {
        if (error instanceof z.ZodError) {
          return reply.status(400).send({
            message: 'Parâmetros inválidos',
            errors: error.message,
          })
        }
        throw error
      }
    },
  )
}
