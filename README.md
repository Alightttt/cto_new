# FutureYou.chat

A full-stack application that helps users make better decisions by chatting with their "Future Self" powered by AI. Track decision outcomes, get reflection reminders, and analyze your decision-making patterns over time.

## Features

- **Outcome Logging UI**: Capture session outcomes with followed_plan, regret_level (0-10), and notes
- **Next-Day Reflection Reminders**: Automated cron job queries sessions needing follow-up and sends transactional emails
- **Notification Management**: Users can opt-in to email or in-app notifications
- **Analytics Dashboard**: 
  - Current streak length
  - Category distribution (pie chart)
  - Regret heatmap by time of day
  - Overall statistics (total logs, avg regret, follow rate)
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Reusable Hooks**: Custom React hooks for fetching analytics and managing state

## Tech Stack

### Backend
- Node.js with Express
- TypeScript
- SQLite (better-sqlite3)
- node-cron for scheduled jobs
- Zod for validation
- Mock email transport for development

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Recharts for data visualization
- React Router

## Project Structure

```
.
├── api/                    # Backend API service
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── controllers/   # Request handlers
│   │   ├── models/        # Data models
│   │   ├── services/      # Business logic (email service)
│   │   ├── jobs/          # Cron jobs (reminder scheduler)
│   │   └── index.ts       # API entry point
│   └── package.json
│
└── frontend/              # Frontend application
    ├── src/
    │   ├── components/
    │   │   ├── dashboard/ # Dashboard widgets
    │   │   ├── outcome/   # Outcome logging form
    │   │   └── notifications/ # Notification settings
    │   ├── hooks/         # Reusable React hooks
    │   ├── services/      # API client
    │   ├── types/         # TypeScript types
    │   └── styles/        # Global styles
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install API dependencies:
```bash
cd api
npm install
```

2. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

### Configuration

Create `.env` file in the `api` directory:
```bash
cp api/.env.example api/.env
```

Default configuration:
- API Port: 3001
- Frontend Port: 3000
- Database: SQLite (auto-created)
- Email Transport: Mock (logs to console)
- Cron Schedule: 9 AM daily (`0 9 * * *`)

### Development

1. Start the API server:
```bash
cd api
npm run dev
```

2. In a new terminal, start the frontend:
```bash
cd frontend
npm run dev
```

3. Access the application at `http://localhost:3000`

### Initial Setup

The application automatically creates:
- Database schema on first run
- Sample user with ID 1
- Tables: users, sessions, outcome_logs, reminder_logs

To create test data, you can use the API endpoints directly or the frontend interface.

## API Endpoints

### Users
- `POST /api/users` - Create user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id/notifications` - Update notification preferences

### Sessions
- `POST /api/sessions` - Create session
- `GET /api/sessions/:id` - Get session by ID
- `GET /api/users/:userId/sessions` - Get user sessions

### Outcome Logs
- `POST /api/outcome-logs` - Create outcome log
- `GET /api/outcome-logs/:id` - Get outcome log by ID
- `GET /api/users/:userId/outcome-logs` - Get user outcome logs

### Analytics
- `GET /api/users/:userId/analytics` - Get user analytics

## Reminder System

The reminder job:
- Runs on a configurable cron schedule (default: 9 AM daily)
- Queries sessions from previous day without outcome logs
- Sends reminder emails to users with email notifications enabled
- Logs all reminder attempts
- In development mode, runs immediately on startup

## Mock Email Transport

In development, emails are logged to the console with clear formatting:
```
============================================================
📧 MOCK EMAIL SENT
============================================================
To: user@example.com
Subject: 🔔 Time to reflect on your session
------------------------------------------------------------
[Email body content]
============================================================
```

## Acceptance Criteria

✅ Reminders fire in dev via mock email transport  
✅ Users can log outcomes (followed_plan, regret_level, notes)  
✅ Dashboard widgets render accurate analytics from API  
✅ Streak length calculated from consecutive daily logs  
✅ Category distribution shown in pie chart  
✅ Regret heatmap by time of day  
✅ Notification opt-in flow (email/in-app)  
✅ Responsive design  
✅ Reusable hooks for API calls  

## Deployment

For production deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

Quick deployment summary:
- **Frontend**: Deploy `frontend/` directory to Vercel
- **Backend**: Deploy `api/` directory to Railway with persistent storage
- Set environment variables as documented in DEPLOYMENT.md
- Connect frontend to backend via `VITE_API_URL` environment variable

## License

MIT
