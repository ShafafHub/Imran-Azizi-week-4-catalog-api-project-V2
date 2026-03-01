import request from 'supertest'
import app from '../src/index.js'
import prisma from '../src/utils/prisma.js'

describe('Catalog API v2 Tests', () => {
  let authToken

  beforeAll(async () => {
    const loginRes = await request(app)
      .post('/auth/login')
      .send({
        email: 'admin@example.com',
        password: 'admin123'
      })
    
    authToken = loginRes.body.token
  })

  afterAll(async () => {
    await prisma.$disconnect()
  })

  describe('Health Check', () => {
    test('GET /health should return ok status', async () => {
      const res = await request(app).get('/health')
      expect(res.statusCode).toBe(200)
      expect(res.body).toHaveProperty('status', 'ok')
    })
  })

  describe('Authentication', () => {
    test('POST /auth/login should return token with valid credentials', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({
          email: 'staff@example.com',
          password: 'staff123'
        })
      
      expect(res.statusCode).toBe(200)
      expect(res.body).toHaveProperty('token')
      expect(res.body.user).toHaveProperty('email', 'staff@example.com')
    })

    test('POST /auth/login should return 401 with invalid credentials', async () => {
      const res = await request(app)
        .post('/auth/login')
        .send({
          email: 'wrong@example.com',
          password: 'wrongpass'
        })
      
      expect(res.statusCode).toBe(401)
    })

    test('GET /auth/me should return user info with valid token', async () => {
      const res = await request(app)
        .get('/auth/me')
        .set('Authorization', `Bearer ${authToken}`)
      
      expect(res.statusCode).toBe(200)
      expect(res.body).toHaveProperty('email')
    })
  })

  describe('Products', () => {
    let productId

    test('GET /products should return list of products', async () => {
      const res = await request(app).get('/products')
      expect(res.statusCode).toBe(200)
      expect(res.body).toHaveProperty('products')
      expect(Array.isArray(res.body.products)).toBe(true)
    })

    test('POST /products should create product with auth', async () => {
      const res = await request(app)
        .post('/products')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Test Product',
          price: 29.99,
          description: 'Test description',
          categoryId: 1
        })
      
      expect(res.statusCode).toBe(201)
      expect(res.body).toHaveProperty('id')
      productId = res.body.id
    })

    test('POST /products should return 401 without auth', async () => {
      const res = await request(app)
        .post('/products')
        .send({
          name: 'Test Product',
          price: 29.99,
          categoryId: 1
        })
      
      expect(res.statusCode).toBe(401)
    })

    test('DELETE /products/:id should delete product with auth', async () => {
      const res = await request(app)
        .delete(`/products/${productId}`)
        .set('Authorization', `Bearer ${authToken}`)
      
      expect(res.statusCode).toBe(204)
    })
  })

  describe('Categories', () => {
    let categoryId

    test('GET /categories should return list of categories', async () => {
      const res = await request(app).get('/categories')
      expect(res.statusCode).toBe(200)
      expect(Array.isArray(res.body)).toBe(true)
    })

    test('POST /categories should create category with auth', async () => {
      const res = await request(app)
        .post('/categories')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Test Category'
        })
      
      expect(res.statusCode).toBe(201)
      expect(res.body).toHaveProperty('id')
      categoryId = res.body.id
    })

    test('DELETE /categories/:id should delete category with auth', async () => {
      const res = await request(app)
        .delete(`/categories/${categoryId}`)
        .set('Authorization', `Bearer ${authToken}`)
      
      expect(res.statusCode).toBe(204)
    })
  })
})