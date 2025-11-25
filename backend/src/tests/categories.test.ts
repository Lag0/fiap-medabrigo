import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import type { FastifyInstance } from 'fastify'
import { closeTestApp, getTestApp } from './setup'

describe('Categories API', () => {
  let app: FastifyInstance

  beforeAll(async () => {
    app = await getTestApp()
  })

  afterAll(async () => {
    await closeTestApp()
  })

  describe('GET /api/v1/categories', () => {
    it('should return 200 and an array of categories', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/categories',
      })

      expect(response.statusCode).toBe(200)
      const body = JSON.parse(response.body)
      expect(Array.isArray(body)).toBe(true)
    })
  })

  describe('GET /api/v1/categories/:id', () => {
    it('should return 404 for non-existent category', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/v1/categories/00000000-0000-0000-0000-000000000000',
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('POST /api/v1/categories', () => {
    it('should create a new category with valid data', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/categories',
        payload: {
          name: 'Test Category',
          description: 'Test description',
        },
      })

      expect(response.statusCode).toBe(201)
      const body = JSON.parse(response.body)
      expect(body.name).toBe('Test Category')
      expect(body.id).toBeDefined()
    })

    it('should return 400 for invalid data', async () => {
      const response = await app.inject({
        method: 'POST',
        url: '/api/v1/categories',
        payload: {
          name: '', // Empty name should fail validation
        },
      })

      expect(response.statusCode).toBe(400)
    })
  })

  describe('PUT /api/v1/categories/:id', () => {
    it('should return 404 for non-existent category', async () => {
      const response = await app.inject({
        method: 'PUT',
        url: '/api/v1/categories/00000000-0000-0000-0000-000000000000',
        payload: {
          name: 'Updated Category',
        },
      })

      expect(response.statusCode).toBe(404)
    })
  })

  describe('DELETE /api/v1/categories/:id', () => {
    it('should return 404 for non-existent category', async () => {
      const response = await app.inject({
        method: 'DELETE',
        url: '/api/v1/categories/00000000-0000-0000-0000-000000000000',
      })

      expect(response.statusCode).toBe(404)
    })
  })
})
