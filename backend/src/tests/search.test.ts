import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import type { FastifyInstance } from 'fastify'
import { closeTestApp, getTestApp } from './setup'

describe('Search API', () => {
  let app: FastifyInstance

  beforeAll(async () => {
    app = await getTestApp()
  })

  afterAll(async () => {
    await closeTestApp()
  })

  describe('GET /api/v1/search/medicines', () => {
    it('should return 200 and search results', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/search/medicines?name=dipirona&lat=-23.55&lng=-46.63',
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.body)
      expect(body).toHaveProperty('results')
      expect(Array.isArray(body.results)).toBe(true)
    })

    it('should return 400 when lat/lng are missing', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/search/medicines?name=dipirona',
      })

      expect(response.statusCode).toBe(400)
    })

    it('should return empty results for non-existent medicine', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/search/medicines?name=nonexistentmedicine123&lat=-23.55&lng=-46.63',
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.body)
      expect(body.results).toHaveLength(0)
    })
  })
})
