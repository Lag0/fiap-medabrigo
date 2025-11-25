import fastifySwagger from '@fastify/swagger'
import fastifySwaggerUI from '@fastify/swagger-ui'
import type { FastifyInstance } from 'fastify'
import { jsonSchemaTransform } from 'fastify-type-provider-zod'

export async function registerSwagger(app: FastifyInstance) {
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'MedAbrigo API',
        description:
          'API para gestão de estoque de medicamentos em abrigos emergenciais',
        version: '1.0.0',
      },
      servers: [
        {
          url: 'http://localhost:3333',
          description: 'Development server',
        },
      ],
      tags: [
        { name: 'Shelters', description: 'Gerenciamento de abrigos' },
        { name: 'Categories', description: 'Categorias de medicamentos' },
        { name: 'Medicines', description: 'Gerenciamento de medicamentos' },
        { name: 'Stock', description: 'Estoque de medicamentos por abrigo' },
        {
          name: 'Search',
          description: 'Busca de medicamentos por proximidade',
        },
      ],
    },
    transform: jsonSchemaTransform,
  })

  await app.register(fastifySwaggerUI, {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: true,
    },
  })
}
