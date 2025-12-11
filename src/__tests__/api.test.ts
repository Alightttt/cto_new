import request from 'supertest';
import app from '../app';
import prisma from '../config/database';

describe('Decision Data APIs Integration Tests', () => {
  let userId: string;
  let sessionId: string;
  let messageId: string;
  let outcomeLogId: string;

  beforeAll(async () => {
    await prisma.$connect();
  });

  afterAll(async () => {
    await prisma.outcomeLog.deleteMany();
    await prisma.message.deleteMany();
    await prisma.decisionSession.deleteMany();
    await prisma.user.deleteMany();
    await prisma.$disconnect();
  });

  describe('User Endpoints', () => {
    it('should create a new user', async () => {
      const response = await request(app).post('/api/users').send({
        email: 'test@example.com',
        name: 'Test User',
      });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.email).toBe('test@example.com');
      expect(response.body.data.name).toBe('Test User');

      userId = response.body.data.id;
    });

    it('should get all users', async () => {
      const response = await request(app).get('/api/users');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should get user by id', async () => {
      const response = await request(app).get(`/api/users/${userId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(userId);
    });
  });

  describe('Decision Session Endpoints', () => {
    it('should create a new decision session', async () => {
      const response = await request(app).post('/api/decision-sessions').send({
        title: 'Test Decision',
        description: 'This is a test decision session',
        context: 'Testing context',
        userId: userId,
      });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe('Test Decision');
      expect(response.body.data.status).toBe('active');

      sessionId = response.body.data.id;
    });

    it('should get all decision sessions', async () => {
      const response = await request(app).get('/api/decision-sessions');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should get decision session by id with messages and outcome logs', async () => {
      const response = await request(app).get(`/api/decision-sessions/${sessionId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(sessionId);
      expect(response.body.data).toHaveProperty('messages');
      expect(response.body.data).toHaveProperty('outcomeLogs');
    });

    it('should update decision session', async () => {
      const response = await request(app).put(`/api/decision-sessions/${sessionId}`).send({
        status: 'completed',
      });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.status).toBe('completed');
    });
  });

  describe('Message Endpoints (Chat)', () => {
    it('should create a new message', async () => {
      const response = await request(app).post('/api/messages').send({
        content: 'This is a test message',
        sender: 'user',
        decisionSessionId: sessionId,
        userId: userId,
      });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.content).toBe('This is a test message');
      expect(response.body.data.sender).toBe('user');

      messageId = response.body.data.id;
    });

    it('should get messages by session id', async () => {
      const response = await request(app).get(`/api/messages/session/${sessionId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should get message by id', async () => {
      const response = await request(app).get(`/api/messages/${messageId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(messageId);
    });
  });

  describe('Outcome Log Endpoints', () => {
    it('should create a new outcome log', async () => {
      const response = await request(app).post('/api/outcome-logs').send({
        outcome: 'Decision made to proceed',
        notes: 'After careful consideration',
        decisionSessionId: sessionId,
        userId: userId,
      });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.outcome).toBe('Decision made to proceed');

      outcomeLogId = response.body.data.id;
    });

    it('should get outcome logs by session id', async () => {
      const response = await request(app).get(`/api/outcome-logs/session/${sessionId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should get outcome log by id', async () => {
      const response = await request(app).get(`/api/outcome-logs/${outcomeLogId}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(outcomeLogId);
    });
  });

  describe('Validation Tests', () => {
    it('should reject invalid email when creating user', async () => {
      const response = await request(app).post('/api/users').send({
        email: 'invalid-email',
        name: 'Test User',
      });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should reject message with invalid sender', async () => {
      const response = await request(app).post('/api/messages').send({
        content: 'Test message',
        sender: 'invalid_sender',
        decisionSessionId: sessionId,
        userId: userId,
      });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should reject decision session without required fields', async () => {
      const response = await request(app).post('/api/decision-sessions').send({
        description: 'Missing title and userId',
      });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });
});
