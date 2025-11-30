const request = require('supertest');
const { app, server } = require('../src/server');
const UserService = require('../src/services/userService');

describe('User API Tests', () => {
  beforeEach(() => {
    UserService.reset();
  });

  afterAll((done) => {
    server.close(done);
  });

  describe('GET /api/users', () => {
    it('should return all users', async () => {
      const res = await request(app).get('/api/users');
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveLength(2);
    });
  });

  describe('GET /api/users/:id', () => {
    it('should return a user by id', async () => {
      const res = await request(app).get('/api/users/1');
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('name', 'John Doe');
    });

    it('should return 404 for non-existent user', async () => {
      const res = await request(app).get('/api/users/999');
      expect(res.statusCode).toBe(404);
    });
  });

  describe('POST /api/users', () => {
    it('should create a new user', async () => {
      const newUser = { name: 'Test User', email: 'test@example.com' };
      const res = await request(app).post('/api/users').send(newUser);
      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body).toHaveProperty('name', 'Test User');
    });

    it('should return 400 if name or email is missing', async () => {
      const res = await request(app).post('/api/users').send({ name: 'Test' });
      expect(res.statusCode).toBe(400);
    });
  });

  describe('PUT /api/users/:id', () => {
    it('should update an existing user', async () => {
      const updatedData = { name: 'Updated Name', email: 'updated@example.com' };
      const res = await request(app).put('/api/users/1').send(updatedData);
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('name', 'Updated Name');
    });

    it('should return 404 for non-existent user', async () => {
      const res = await request(app).put('/api/users/999').send({ name: 'Test' });
      expect(res.statusCode).toBe(404);
    });
  });

  describe('DELETE /api/users/:id', () => {
    it('should delete a user', async () => {
      const res = await request(app).delete('/api/users/1');
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('message', 'User deleted successfully');
    });

    it('should return 404 for non-existent user', async () => {
      const res = await request(app).delete('/api/users/999');
      expect(res.statusCode).toBe(404);
    });
  });
});
