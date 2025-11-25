import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import type { FastifyInstance } from 'fastify'
import { closeTestApp, getTestApp } from './setup'

describe('Shelters API', () => {
  let app: FastifyInstance

  beforeAll(async () => {
    app = await getTestApp()
  })

  afterAll(async () => {
    await closeTestApp()
  })

  describe('GET /api/v1/shelters', () => {
    it('should return 200 and an array of shelters', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/shelters',
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.body)
      expect(Array.isArray(body)).toBe(true)
    })

    it('should filter shelters by location', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/shelters?lat=-23.55&lng=-46.63',
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.body)
      expect(Array.isArray(body)).toBe(true)
    })
  })

  describe('GET /api/v1/shelters/:id', () => {
    it('should return 404 for non-existent shelter', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/shelters/00000000-0000-0000-0000-000000000000',
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('POST /api/v1/shelters', () => {
    it('should create a new shelter with valid data', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/shelters',
        payload: {
          name: 'Test Shelter',
          address: 'Test Address, 123',
          latitude: -23.55,
          longitude: -46.63,
          capacity: 100,
          phone: '11999999999',
        },
      })

      expect(response.statusCode).toBe(201)
      const body = JSON.parse(response.body)
      expect(body.name).toBe('Test Shelter')
      expect(body.id).toBeDefined()
    })

    it('should return 400 for invalid data', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/shelters',
        payload: {
          name: '', // Empty name should fail validation
          latitude: -23.55,
          longitude: -46.63,
        },
      })

      expect(response.statusCode).toBe(400)
    })
  })

  describe('PUT /api/v1/shelters/:id', () => {
    it('should return 404 for non-existent shelter', async () => {
      const response = await app.inject({
        method: 'PUT',
        url: '/api/v1/shelters/00000000-0000-0000-0000-000000000000',
        payload: {
          name: 'Updated Shelter',
        },
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('DELETE /api/v1/shelters/:id', () => {
    it('should return 404 for non-existent shelter', async () => {
      const response = await app.inject({
        method: 'DELETE',
        url: '/api/v1/shelters/00000000-0000-0000-0000-000000000000',
      })

      expect(response.statusCode).toBe(404)
    })
  })
})
