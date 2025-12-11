import db from '../config/database';

export interface User {
  id: number;
  email: string;
  notification_preference: 'email' | 'in_app' | 'both';
  email_notifications_enabled: boolean;
  in_app_notifications_enabled: boolean;
  created_at: string;
}

export interface CreateUserInput {
  email: string;
  notification_preference?: 'email' | 'in_app' | 'both';
  email_notifications_enabled?: boolean;
  in_app_notifications_enabled?: boolean;
}

export interface UpdateNotificationPreferencesInput {
  notification_preference?: 'email' | 'in_app' | 'both';
  email_notifications_enabled?: boolean;
  in_app_notifications_enabled?: boolean;
}

export const UserModel = {
  findById(id: number): User | undefined {
    return db.prepare('SELECT * FROM users WHERE id = ?').get(id) as User | undefined;
  },

  findByEmail(email: string): User | undefined {
    return db.prepare('SELECT * FROM users WHERE email = ?').get(email) as User | undefined;
  },

  create(data: CreateUserInput): User {
    const stmt = db.prepare(`
      INSERT INTO users (email, notification_preference, email_notifications_enabled, in_app_notifications_enabled)
      VALUES (?, ?, ?, ?)
    `);
    
    const result = stmt.run(
      data.email,
      data.notification_preference || 'email',
      data.email_notifications_enabled !== undefined ? (data.email_notifications_enabled ? 1 : 0) : 1,
      data.in_app_notifications_enabled !== undefined ? (data.in_app_notifications_enabled ? 1 : 0) : 1
    );

    return this.findById(result.lastInsertRowid as number)!;
  },

  updateNotificationPreferences(userId: number, data: UpdateNotificationPreferencesInput): User | undefined {
    const updates: string[] = [];
    const values: any[] = [];

    if (data.notification_preference !== undefined) {
      updates.push('notification_preference = ?');
      values.push(data.notification_preference);
    }
    if (data.email_notifications_enabled !== undefined) {
      updates.push('email_notifications_enabled = ?');
      values.push(data.email_notifications_enabled ? 1 : 0);
    }
    if (data.in_app_notifications_enabled !== undefined) {
      updates.push('in_app_notifications_enabled = ?');
      values.push(data.in_app_notifications_enabled ? 1 : 0);
    }

    if (updates.length === 0) {
      return this.findById(userId);
    }

    values.push(userId);
    const stmt = db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return this.findById(userId);
  },

  getAll(): User[] {
    return db.prepare('SELECT * FROM users').all() as User[];
  }
};
