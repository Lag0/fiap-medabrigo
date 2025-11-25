import cors from '@fastify/cors'
import Fastify, { type FastifyInstance } from 'fastify'
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { env } from '@/config/env'
import { categoryController } from '@/modules/category/category.controller'
import { medicineController } from '@/modules/medicine/medicine.controller'
import { searchController } from '@/modules/search/search.controller'
import { shelterController } from '@/modules/shelter/shelter.controller'
import { stockController } from '@/modules/stock/stock.controller'
import { registerSwagger } from '@/plugins/swagger'

export async function buildApp(): Promise<FastifyInstance> {
  const isDevelopment = process.env.NODE_ENV === 'development'
  const isTest = process.env.NODE_ENV === 'test'

  const app = Fastify({
    logger: isDevelopment && !isTest,
  }).withTypeProvider<ZodTypeProvider>()

  // Set Zod compilers
  app.setValidatorCompiler(validatorCompiler)
  app.setSerializerCompiler(serializerCompiler)

  // Register CORS
  await app.register(cors, {
    origin: true,
    methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH', 'OPTIONS'],
    credentials: true,
  })

  // Register Swagger (skip in test mode for faster tests)
  if (!isTest) {
    await registerSwagger(app)
  }

  // Register routes with /api/v1 prefix
  await app.register(
    async (api) => {
      await api.register(categoryController)
      await api.register(shelterController)
      await api.register(medicineController)
      await api.register(stockController)
      await api.register(searchController)
    },
    { prefix: '/api/v1' },
  )

  // Health check
  app.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() }
  })

  return app
}

async function bootstrap() {
  const app = await buildApp()

  try {
    await app.listen({ port: env.PORT, host: env.HOST })
    console.log(`
    🏥 MedAbrigo API running!
    📍 Server: http://localhost:${env.PORT}
    📚 Docs:   http://localhost:${env.PORT}/docs
    `)
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

// Only run bootstrap if this file is executed directly (not imported)
if (import.meta.main) {
  bootstrap()
}
