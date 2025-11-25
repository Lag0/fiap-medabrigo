import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import {
  categoryParamsSchema,
  createCategorySchema,
  updateCategorySchema,
} from './category.schema'
import { categoryService } from './category.service'

// Response schemas
const categoryResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  createdAt: z.coerce.string(),
})

const categoriesArraySchema = z.array(categoryResponseSchema)

const errorResponseSchema = z.object({
  message: z.string(),
})

export async function categoryController(app: FastifyInstance) {
  // GET /categories - Lista todas as categorias
  app.get(
    '/categories',
    {
      schema: {
        tags: ['Categories'],
        summary: 'Lista todas as categorias',
        response: {
          200: categoriesArraySchema,
        },
      },
    },
    async () => {
      return categoryService.getAll()
    },
  )

  // GET /categories/:id - Busca categoria por ID
  app.get(
    '/categories/:id',
    {
      schema: {
        tags: ['Categories'],
        summary: 'Busca categoria por ID',
        params: categoryParamsSchema,
        response: {
          200: categoryResponseSchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      try {
        return await categoryService.getById(id)
      } catch {
        return reply.status(404).send({ message: 'Categoria não encontrada' })
      }
    },
  )

  // POST /categories - Cria nova categoria
  app.post(
    '/categories',
    {
      schema: {
        tags: ['Categories'],
        summary: 'Cria nova categoria',
        body: createCategorySchema,
        response: {
          201: categoryResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const data = request.body as z.infer<typeof createCategorySchema>
      const category = await categoryService.create(data)
      return reply.status(201).send(category)
    },
  )

  // PUT /categories/:id - Atualiza categoria
  app.put(
    '/categories/:id',
    {
      schema: {
        tags: ['Categories'],
        summary: 'Atualiza categoria',
        params: categoryParamsSchema,
        body: updateCategorySchema,
        response: {
          200: categoryResponseSchema,
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      const data = request.body as z.infer<typeof updateCategorySchema>
      try {
        return await categoryService.update(id, data)
      } catch {
        return reply.status(404).send({ message: 'Categoria não encontrada' })
      }
    },
  )

  // DELETE /categories/:id - Remove categoria
  app.delete(
    '/categories/:id',
    {
      schema: {
        tags: ['Categories'],
        summary: 'Remove categoria',
        params: categoryParamsSchema,
        response: {
          204: z.null(),
          404: errorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params as { id: string }
      try {
        await categoryService.delete(id)
        return reply.status(204).send()
      } catch {
        return reply.status(404).send({ message: 'Categoria não encontrada' })
      }
    },
  )
}
