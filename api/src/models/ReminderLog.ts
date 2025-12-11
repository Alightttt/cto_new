import db from '../config/database';

export interface ReminderLog {
  id: number;
  session_id: number;
  user_id: number;
  sent_at: string;
  status: string;
}

export interface CreateReminderLogInput {
  session_id: number;
  user_id: number;
  status?: string;
}

export const ReminderLogModel = {
  create(data: CreateReminderLogInput): ReminderLog {
    const stmt = db.prepare(`
      INSERT INTO reminder_logs (session_id, user_id, status)
      VALUES (?, ?, ?)
    `);
    
    const result = stmt.run(
      data.session_id,
      data.user_id,
      data.status || 'sent'
    );

    return db.prepare('SELECT * FROM reminder_logs WHERE id = ?')
      .get(result.lastInsertRowid) as ReminderLog;
  },

  findBySessionId(sessionId: number): ReminderLog | undefined {
    return db.prepare('SELECT * FROM reminder_logs WHERE session_id = ?')
      .get(sessionId) as ReminderLog | undefined;
  }
};
