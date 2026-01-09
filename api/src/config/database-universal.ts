import Database from 'better-sqlite3';
import { Pool } from 'pg';
import path from 'path';
import fs from 'fs';

const isProduction = process.env.NODE_ENV === 'production';
const usePostgres = isProduction || !!process.env.DATABASE_URL;

let sqliteDb: Database.Database | null = null;
let pgPool: Pool | null = null;

if (usePostgres) {
  pgPool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL?.includes('railway') || process.env.DATABASE_URL?.includes('render')
      ? { rejectUnauthorized: false }
      : undefined
  });

  // Initialize PostgreSQL schema
  const initSchema = async () => {
    const client = await pgPool!.connect();
    try {
      await client.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          notification_preference TEXT DEFAULT 'email',
          email_notifications_enabled BOOLEAN DEFAULT true,
          in_app_notifications_enabled BOOLEAN DEFAULT true,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS sessions (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL,
          category TEXT NOT NULL,
          scheduled_time TIMESTAMP NOT NULL,
          completed BOOLEAN DEFAULT false,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS outcome_logs (
          id SERIAL PRIMARY KEY,
          session_id INTEGER NOT NULL,
          user_id INTEGER NOT NULL,
          followed_plan BOOLEAN NOT NULL,
          regret_level INTEGER NOT NULL CHECK(regret_level >= 0 AND regret_level <= 10),
          notes TEXT,
          logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (session_id) REFERENCES sessions(id),
          FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS reminder_logs (
          id SERIAL PRIMARY KEY,
          session_id INTEGER NOT NULL,
          user_id INTEGER NOT NULL,
          sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          status TEXT DEFAULT 'sent',
          FOREIGN KEY (session_id) REFERENCES sessions(id),
          FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE INDEX IF NOT EXISTS idx_outcome_logs_user_id ON outcome_logs(user_id);
        CREATE INDEX IF NOT EXISTS idx_outcome_logs_logged_at ON outcome_logs(logged_at);
        CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
        CREATE INDEX IF NOT EXISTS idx_sessions_scheduled_time ON sessions(scheduled_time);
      `);
    } finally {
      client.release();
    }
  };

  initSchema().catch(console.error);
} else {
  // SQLite for local development
  const dbPath = process.env.DATABASE_PATH || './data/database.db';
  const dbDir = path.dirname(dbPath);

  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  sqliteDb = new Database(dbPath);

  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      notification_preference TEXT DEFAULT 'email',
      email_notifications_enabled BOOLEAN DEFAULT 1,
      in_app_notifications_enabled BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      category TEXT NOT NULL,
      scheduled_time DATETIME NOT NULL,
      completed BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS outcome_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      followed_plan BOOLEAN NOT NULL,
      regret_level INTEGER NOT NULL CHECK(regret_level >= 0 AND regret_level <= 10),
      notes TEXT,
      logged_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (session_id) REFERENCES sessions(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS reminder_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'sent',
      FOREIGN KEY (session_id) REFERENCES sessions(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE INDEX IF NOT EXISTS idx_outcome_logs_user_id ON outcome_logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_outcome_logs_logged_at ON outcome_logs(logged_at);
    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_scheduled_time ON sessions(scheduled_time);
  `);
}

// Universal database interface
export const db = {
  async query(sql: string, params: any[] = []): Promise<any[]> {
    if (usePostgres && pgPool) {
      const result = await pgPool.query(sql, params);
      return result.rows;
    } else if (sqliteDb) {
      return sqliteDb.prepare(sql).all(...params);
    }
    throw new Error('Database not initialized');
  },

  async get(sql: string, params: any[] = []): Promise<any> {
    if (usePostgres && pgPool) {
      const result = await pgPool.query(sql, params);
      return result.rows[0];
    } else if (sqliteDb) {
      return sqliteDb.prepare(sql).get(...params);
    }
    throw new Error('Database not initialized');
  },

  async run(sql: string, params: any[] = []): Promise<any> {
    if (usePostgres && pgPool) {
      const result = await pgPool.query(sql, params);
      return { changes: result.rowCount, lastInsertRowid: result.rows[0]?.id };
    } else if (sqliteDb) {
      return sqliteDb.prepare(sql).run(...params);
    }
    throw new Error('Database not initialized');
  },

  async close() {
    if (pgPool) {
      await pgPool.end();
    }
    if (sqliteDb) {
      sqliteDb.close();
    }
  }
};

export default db;
