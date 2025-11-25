import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import type { FastifyInstance } from 'fastify'
import { closeTestApp, getTestApp } from './setup'

describe('Stock API', () => {
  let app: FastifyInstance

  beforeAll(async () => {
    app = await getTestApp()
  })

  afterAll(async () => {
    await closeTestApp()
  })

  describe('GET /api/v1/shelters/:id/stock', () => {
    it('should return 404 for non-existent shelter', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/shelters/00000000-0000-0000-0000-000000000000/stock',
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('POST /api/v1/shelters/:id/stock', () => {
    it('should return error for non-existent shelter or medicine', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/shelters/00000000-0000-0000-0000-000000000000/stock',
        payload: {
          medicineId: '00000000-0000-0000-0000-000000000000',
          quantity: 10,
        },
      })

      // Returns 400 (validation) or 404 (not found) depending on order of checks
      expect([400, 404]).toContain(response.statusCode)
    })
  })

  describe('PUT /api/v1/shelters/:id/stock/:itemId', () => {
    it('should return 404 for non-existent stock item', async () => {
      const response = await app.inject({
        method: 'PUT',
        url: '/api/v1/shelters/00000000-0000-0000-0000-000000000000/stock/00000000-0000-0000-0000-000000000000',
        payload: {
          quantity: 20,
        },
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('DELETE /api/v1/shelters/:id/stock/:itemId', () => {
    it('should return 404 for non-existent stock item', async () => {
      const response = await app.inject({
        method: 'DELETE',
        url: '/api/v1/shelters/00000000-0000-0000-0000-000000000000/stock/00000000-0000-0000-0000-000000000000',
      })

      expect(response.statusCode).toBe(404)
    })
  })
})
