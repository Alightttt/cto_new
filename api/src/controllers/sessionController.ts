import { Request, Response } from 'express';
import { SessionModel } from '../models/Session';
import { z } from 'zod';

const createSessionSchema = z.object({
  user_id: z.number().int().positive(),
  category: z.string().min(1),
  scheduled_time: z.string().datetime()
});

export const sessionController = {
  async createSession(req: Request, res: Response) {
    try {
      const data = createSessionSchema.parse(req.body);
      const session = SessionModel.create(data);
      res.status(201).json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      console.error('Error creating session:', error);
      res.status(500).json({ error: 'Failed to create session' });
    }
  },

  async getSession(req: Request, res: Response) {
    try {
      const sessionId = parseInt(req.params.id);
      const session = SessionModel.findById(sessionId);
      
      if (!session) {
        return res.status(404).json({ error: 'Session not found' });
      }

      res.json(session);
    } catch (error) {
      console.error('Error fetching session:', error);
      res.status(500).json({ error: 'Failed to fetch session' });
    }
  },

  async getUserSessions(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.userId);
      const sessions = SessionModel.findByUserId(userId);
      res.json(sessions);
    } catch (error) {
      console.error('Error fetching sessions:', error);
      res.status(500).json({ error: 'Failed to fetch sessions' });
    }
  }
};
