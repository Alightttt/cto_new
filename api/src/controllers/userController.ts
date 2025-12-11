import { Request, Response } from 'express';
import { UserModel } from '../models/User';
import { z } from 'zod';

const createUserSchema = z.object({
  email: z.string().email(),
  notification_preference: z.enum(['email', 'in_app', 'both']).optional(),
  email_notifications_enabled: z.boolean().optional(),
  in_app_notifications_enabled: z.boolean().optional()
});

const updateNotificationPreferencesSchema = z.object({
  notification_preference: z.enum(['email', 'in_app', 'both']).optional(),
  email_notifications_enabled: z.boolean().optional(),
  in_app_notifications_enabled: z.boolean().optional()
});

export const userController = {
  async createUser(req: Request, res: Response) {
    try {
      const data = createUserSchema.parse(req.body);
      
      const existingUser = UserModel.findByEmail(data.email);
      if (existingUser) {
        return res.status(400).json({ error: 'User with this email already exists' });
      }

      const user = UserModel.create(data);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      console.error('Error creating user:', error);
      res.status(500).json({ error: 'Failed to create user' });
    }
  },

  async getUser(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.id);
      const user = UserModel.findById(userId);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ error: 'Failed to fetch user' });
    }
  },

  async updateNotificationPreferences(req: Request, res: Response) {
    try {
      const userId = parseInt(req.params.id);
      const data = updateNotificationPreferencesSchema.parse(req.body);

      const user = UserModel.updateNotificationPreferences(userId, data);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      console.error('Error updating notification preferences:', error);
      res.status(500).json({ error: 'Failed to update preferences' });
    }
  },

  async getAllUsers(req: Request, res: Response) {
    try {
      const users = UserModel.getAll();
      res.json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  }
};
