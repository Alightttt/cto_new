# Quick Start Guide

Get the Outcome Dashboard up and running in 5 minutes!

## 1. Install Dependencies

```bash
# Install API dependencies
cd api
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## 2. Start the Backend

```bash
cd api
npm run dev
```

You should see:
```
🌱 Seeding database with sample data...
✅ Created demo user
✅ Created 15 sample sessions and 14 outcome logs
✨ Database seeding completed!
🚀 Server running on port 3001
📅 Reminder job scheduled with cron: 0 9 * * *
🔧 Dev mode: Running initial reminder check...
============================================================
📧 MOCK EMAIL SENT
============================================================
To: demo@example.com
Subject: 🔔 Time to reflect on your session
...
```

## 3. Start the Frontend

In a new terminal:

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
```

## 4. Open the Application

Open your browser to: **http://localhost:3000**

## 5. Explore the Features

### Dashboard (Default Page)
- View your current streak 🔥
- See statistics: total sessions, average regret, follow rate
- Explore category distribution (pie chart)
- Analyze regret patterns by time of day (heatmap)

### Log Outcome
1. Click "Log Outcome" in the navigation
2. Choose whether you followed your plan (Yes/No)
3. Set your regret level (0-10 slider)
4. Add optional notes
5. Click "Submit Outcome"

### Notification Settings
1. Click "Notifications" in the navigation
2. Choose your preference: Email, In-App, or Both
3. Toggle email notifications on/off
4. Toggle in-app notifications on/off

## Demo Data

The application comes pre-loaded with:
- **Demo User**: demo@example.com (User ID: 1)
- **15 Sessions**: Across 5 categories (Work, Exercise, Study, Meditation, Hobby)
- **14 Outcome Logs**: With varying regret levels and follow rates
- **1 Pending Session**: From yesterday (triggers reminder email)

## API Endpoints

Base URL: `http://localhost:3001/api`

### Quick Tests

```bash
# Health check
curl http://localhost:3001/health

# Get user analytics
curl http://localhost:3001/api/users/1/analytics

# Get user info
curl http://localhost:3001/api/users/1

# Get user outcome logs
curl http://localhost:3001/api/users/1/outcome-logs

# Get user sessions
curl http://localhost:3001/api/users/1/sessions
```

## Reminder System

The reminder job:
- **Runs on schedule**: Default is 9 AM daily (configurable via `CRON_SCHEDULE` in `.env`)
- **Runs immediately**: In development mode on server startup
- **Sends emails**: Via mock transport (logs to console)
- **Queries sessions**: From previous day without outcome logs

To test reminders:
1. Check API console output on startup
2. Look for "📧 MOCK EMAIL SENT" messages
3. Create a new session for yesterday without logging outcome
4. Restart API to trigger reminder check

## Troubleshooting

### Port Already in Use

If port 3001 or 3000 is already in use:

**API**: Edit `api/.env` and change `PORT=3001` to another port
**Frontend**: Edit `frontend/vite.config.ts` and change `server.port: 3000`

### Database Issues

Reset the database:
```bash
cd api
rm -rf data/
npm run dev  # Will recreate database with seed data
```

### TypeScript Errors

Run type checking:
```bash
# API
cd api && npm run typecheck

# Frontend
cd frontend && npm run typecheck

# Both
npm run typecheck
```

## Next Steps

1. **Create Custom Sessions**: Use the API to create sessions for your actual activities
2. **Log Real Outcomes**: Track your real sessions and reflect on them
3. **Analyze Patterns**: Use the dashboard to identify trends in your behavior
4. **Customize Categories**: Modify the seed data to include your own activity categories
5. **Set Up Real Emails**: Replace mock transport with real email service (SendGrid, AWS SES, etc.)

## Production Build

```bash
# Build API
cd api
npm run build
npm start

# Build Frontend
cd frontend
npm run build
npm run preview
```

The production builds will be in:
- API: `api/dist/`
- Frontend: `frontend/dist/`

## Support

For detailed testing instructions, see [TESTING.md](TESTING.md)
For architecture and development info, see [README.md](README.md)
