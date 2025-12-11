import db from '../config/database';

export interface Session {
  id: number;
  user_id: number;
  category: string;
  scheduled_time: string;
  completed: boolean;
  created_at: string;
}

export interface CreateSessionInput {
  user_id: number;
  category: string;
  scheduled_time: string;
}

export const SessionModel = {
  findById(id: number): Session | undefined {
    return db.prepare('SELECT * FROM sessions WHERE id = ?').get(id) as Session | undefined;
  },

  findByUserId(userId: number): Session[] {
    return db.prepare('SELECT * FROM sessions WHERE user_id = ? ORDER BY scheduled_time DESC')
      .all(userId) as Session[];
  },

  create(data: CreateSessionInput): Session {
    const stmt = db.prepare(`
      INSERT INTO sessions (user_id, category, scheduled_time)
      VALUES (?, ?, ?)
    `);
    
    const result = stmt.run(data.user_id, data.category, data.scheduled_time);
    return this.findById(result.lastInsertRowid as number)!;
  },

  markCompleted(id: number): void {
    db.prepare('UPDATE sessions SET completed = 1 WHERE id = ?').run(id);
  },

  getSessionsNeedingFollowUp(): Session[] {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStart = new Date(yesterday.setHours(0, 0, 0, 0)).toISOString();
    const yesterdayEnd = new Date(yesterday.setHours(23, 59, 59, 999)).toISOString();

    return db.prepare(`
      SELECT s.* FROM sessions s
      LEFT JOIN outcome_logs ol ON s.id = ol.session_id
      WHERE s.scheduled_time >= ? 
        AND s.scheduled_time <= ?
        AND ol.id IS NULL
    `).all(yesterdayStart, yesterdayEnd) as Session[];
  }
};
