import type { FastifyInstance } from 'fastify'

// Set test environment before importing anything else
process.env.NODE_ENV = 'test'

// Store app instance in a Map to avoid TDZ issues
const appStore: { instance: FastifyInstance | null } = { instance: null }

export async function getTestApp(): Promise<FastifyInstance> {
  if (!appStore.instance) {
    const { buildApp } = await import('@/server')
    appStore.instance = await buildApp()
    await appStore.instance.ready()
  }
  return appStore.instance
}

export async function closeTestApp(): Promise<void> {
  if (appStore.instance) {
    await appStore.instance.close()
    appStore.instance = null
  }
}
