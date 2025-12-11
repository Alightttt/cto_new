import { Request, Response } from 'express';
import { OutcomeLogModel } from '../models/OutcomeLog';
import { SessionModel } from '../models/Session';
import { z } from 'zod';

const createOutcomeLogSchema = z.object({
  session_id: z.number().int().positive(),
  user_id: z.number().int().positive(),
  followed_plan: z.boolean(),
  regret_level: z.number().int().min(0).max(10),
  notes: z.string().optional(),
  logged_at: z.string().datetime().optional()
});

export const outcomeLogController = {
  async createOutcomeLog(req: Request, res: Response) {
    try {
      const data = createOutcomeLogSchema.parse(req.body);
      
      const session = SessionModel.findById(data.session_id);
      if (!session) {
        return res.status(404).json({ error: 'Session not found' });
      }

      const outcomeLog = OutcomeLogModel.create(data);
      SessionModel.markCompleted(data.session_id);
      
      res.status(201).json(outcomeLog);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      console.error('Error creating outcome log:', error);
      res.status(500).json({ error: 'Failed to create outcome log' });
    }
  },

  async getOutcomeLog(req: Request, res: Response) {
    try {
      const logId = parseInt(req.params.id);
      const log = OutcomeLogModel.findById(logId);
      
      if (!log) {
        return res.status(404).json({ error: 'Outcome log not found' });
      }

      res.json(log);
    } catch (error) {
      console.error('Error fetching outcome log:', error);
      res.status(500).json({ error: 'Failed to fetch outcome log' });
    }
  },

  async getUserOutcomeLogs(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.userId);
      const logs = OutcomeLogModel.findByUserId(userId);
      res.json(logs);
    } catch (error) {
      console.error('Error fetching outcome logs:', error);
      res.status(500).json({ error: 'Failed to fetch outcome logs' });
    }
  },

  async getUserAnalytics(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.userId);
      const analytics = OutcomeLogModel.getAnalytics(userId);
      res.json(analytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      res.status(500).json({ error: 'Failed to fetch analytics' });
    }
  }
};
