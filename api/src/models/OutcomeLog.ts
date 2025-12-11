import db from '../config/database';

export interface OutcomeLog {
  id: number;
  session_id: number;
  user_id: number;
  followed_plan: boolean;
  regret_level: number;
  notes: string | null;
  logged_at: string;
  created_at: string;
}

export interface CreateOutcomeLogInput {
  session_id: number;
  user_id: number;
  followed_plan: boolean;
  regret_level: number;
  notes?: string;
  logged_at?: string;
}

export interface OutcomeLogWithSession extends OutcomeLog {
  category: string;
  scheduled_time: string;
}

export const OutcomeLogModel = {
  findById(id: number): OutcomeLog | undefined {
    return db.prepare('SELECT * FROM outcome_logs WHERE id = ?').get(id) as OutcomeLog | undefined;
  },

  findByUserId(userId: number): OutcomeLogWithSession[] {
    return db.prepare(`
      SELECT 
        ol.*,
        s.category,
        s.scheduled_time
      FROM outcome_logs ol
      JOIN sessions s ON ol.session_id = s.id
      WHERE ol.user_id = ?
      ORDER BY ol.logged_at DESC
    `).all(userId) as OutcomeLogWithSession[];
  },

  create(data: CreateOutcomeLogInput): OutcomeLog {
    const stmt = db.prepare(`
      INSERT INTO outcome_logs (session_id, user_id, followed_plan, regret_level, notes, logged_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    const result = stmt.run(
      data.session_id,
      data.user_id,
      data.followed_plan ? 1 : 0,
      data.regret_level,
      data.notes || null,
      data.logged_at || new Date().toISOString()
    );

    return this.findById(result.lastInsertRowid as number)!;
  },

  getAnalytics(userId: number) {
    const logs = this.findByUserId(userId);
    
    const streak = this.calculateStreak(userId);
    const categoryDistribution = this.getCategoryDistribution(userId);
    const regretHeatmap = this.getRegretHeatmap(userId);
    const totalLogs = logs.length;
    const avgRegretLevel = logs.length > 0 
      ? logs.reduce((sum, log) => sum + log.regret_level, 0) / logs.length 
      : 0;
    const followedPlanRate = logs.length > 0
      ? (logs.filter(log => log.followed_plan).length / logs.length) * 100
      : 0;

    return {
      streak,
      categoryDistribution,
      regretHeatmap,
      totalLogs,
      avgRegretLevel: Math.round(avgRegretLevel * 10) / 10,
      followedPlanRate: Math.round(followedPlanRate * 10) / 10
    };
  },

  calculateStreak(userId: number): number {
    const logs = db.prepare(`
      SELECT DATE(logged_at) as log_date
      FROM outcome_logs
      WHERE user_id = ?
      GROUP BY DATE(logged_at)
      ORDER BY log_date DESC
    `).all(userId) as { log_date: string }[];

    if (logs.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < logs.length; i++) {
      const logDate = new Date(logs[i].log_date);
      logDate.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - i);
      expectedDate.setHours(0, 0, 0, 0);

      if (logDate.getTime() === expectedDate.getTime()) {
        streak++;
      } else if (i === 0 && logDate.getTime() === new Date(today.getTime() - 86400000).getTime()) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  },

  getCategoryDistribution(userId: number): { category: string; count: number; percentage: number }[] {
    const results = db.prepare(`
      SELECT 
        s.category,
        COUNT(*) as count
      FROM outcome_logs ol
      JOIN sessions s ON ol.session_id = s.id
      WHERE ol.user_id = ?
      GROUP BY s.category
      ORDER BY count DESC
    `).all(userId) as { category: string; count: number }[];

    const total = results.reduce((sum, r) => sum + r.count, 0);
    
    return results.map(r => ({
      ...r,
      percentage: total > 0 ? Math.round((r.count / total) * 100 * 10) / 10 : 0
    }));
  },

  getRegretHeatmap(userId: number): { hour: number; avgRegret: number; count: number }[] {
    const results = db.prepare(`
      SELECT 
        CAST(strftime('%H', s.scheduled_time) AS INTEGER) as hour,
        AVG(ol.regret_level) as avgRegret,
        COUNT(*) as count
      FROM outcome_logs ol
      JOIN sessions s ON ol.session_id = s.id
      WHERE ol.user_id = ?
      GROUP BY hour
      ORDER BY hour
    `).all(userId) as { hour: number; avgRegret: number; count: number }[];

    return results.map(r => ({
      ...r,
      avgRegret: Math.round(r.avgRegret * 10) / 10
    }));
  }
};
