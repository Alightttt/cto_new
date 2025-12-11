import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { userController } from './controllers/userController';
import { sessionController } from './controllers/sessionController';
import { outcomeLogController } from './controllers/outcomeLogController';
import { startReminderJob } from './jobs/reminderJob';
import { seedDatabase } from './utils/seed';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Configure CORS for production
const corsOptions = {
  origin: process.env.WEB_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

if (process.env.NODE_ENV !== 'production') {
  seedDatabase();
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/api/users', userController.createUser);
app.get('/api/users', userController.getAllUsers);
app.get('/api/users/:id', userController.getUser);
app.patch('/api/users/:id/notifications', userController.updateNotificationPreferences);

app.post('/api/sessions', sessionController.createSession);
app.get('/api/sessions/:id', sessionController.getSession);
app.get('/api/users/:userId/sessions', sessionController.getUserSessions);

app.post('/api/outcome-logs', outcomeLogController.createOutcomeLog);
app.get('/api/outcome-logs/:id', outcomeLogController.getOutcomeLog);
app.get('/api/users/:userId/outcome-logs', outcomeLogController.getUserOutcomeLogs);
app.get('/api/users/:userId/analytics', outcomeLogController.getUserAnalytics);

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}`);
  startReminderJob();
});
