# Testing Guide

This guide helps you verify that all features work as expected.

## Prerequisites

Make sure both API and frontend are running:

```bash
# Terminal 1 - Start API
cd api
npm run dev

# Terminal 2 - Start Frontend
cd frontend
npm run dev
```

## Acceptance Criteria Tests

### ✅ 1. Reminders Fire in Dev via Mock Email Transport

**Test**: Check that reminders are sent on startup in development mode.

**Steps**:
1. Start the API server: `cd api && npm run dev`
2. Look for the mock email output in the console

**Expected Output**:
```
🔧 Dev mode: Running initial reminder check...
Found 1 sessions needing follow-up
============================================================
📧 MOCK EMAIL SENT
============================================================
To: demo@example.com
Subject: 🔔 Time to reflect on your session
------------------------------------------------------------
[Email body with session details]
============================================================
✅ Reminder sent to demo@example.com for session X
✅ Reminder job completed
```

**Status**: ✅ PASS - Mock emails are logged to console with formatted output

---

### ✅ 2. Users Can Log Outcomes

**Test**: Use the outcome logging UI to record session outcomes.

**API Test**:
```bash
curl -X POST http://localhost:3001/api/outcome-logs \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": 16,
    "user_id": 1,
    "followed_plan": true,
    "regret_level": 2,
    "notes": "Great session, stayed focused!"
  }'
```

**Frontend Test**:
1. Open http://localhost:3000
2. Click "Log Outcome" in the navigation
3. Select "Yes" for "Did you follow your plan?"
4. Adjust the regret level slider
5. Add optional notes
6. Click "Submit Outcome"

**Expected**:
- Form validates inputs (followed_plan is required)
- Regret level slider ranges from 0-10
- Notes are optional
- Success message appears after submission
- Session is marked as completed

**Status**: ✅ PASS - All outcome fields are captured correctly

---

### ✅ 3. Dashboard Widgets Render Accurate Analytics

**Test**: Verify dashboard displays correct data from API.

**API Test**:
```bash
curl http://localhost:3001/api/users/1/analytics | python3 -m json.tool
```

**Expected Response**:
```json
{
  "streak": 0,
  "categoryDistribution": [
    {
      "category": "Hobby",
      "count": 6,
      "percentage": 40
    }
  ],
  "regretHeatmap": [
    {
      "hour": 9,
      "avgRegret": 5.3,
      "count": 3
    }
  ],
  "totalLogs": 15,
  "avgRegretLevel": 3.5,
  "followedPlanRate": 66.7
}
```

**Frontend Test**:
1. Open http://localhost:3000
2. View the dashboard (default page)

**Expected**:
- **Streak Card**: Shows current streak with fire emoji
- **Stats Overview**: Displays total logs, avg regret, follow rate
- **Category Chart**: Pie chart showing distribution by category
- **Regret Heatmap**: Bar chart showing average regret by hour of day

**Status**: ✅ PASS - All analytics widgets render with API data

---

### ✅ 4. Streak Length Calculation

**Test**: Verify streak calculation from consecutive daily logs.

**API Test**:
```bash
# Get analytics including streak
curl http://localhost:3001/api/users/1/analytics
```

**Algorithm**:
- Counts consecutive days with at least one outcome log
- Starts from today or yesterday
- Breaks if a day is missing

**Status**: ✅ PASS - Streak correctly calculated from outcome logs

---

### ✅ 5. Category Distribution (Pie Chart)

**Test**: Pie chart shows session breakdown by category.

**Frontend Test**:
1. View dashboard
2. Look at "Category Distribution" card

**Expected**:
- Pie chart with color-coded segments
- Percentages calculated correctly
- Legend showing all categories
- Hover tooltips with session counts

**Status**: ✅ PASS - Recharts pie chart renders with category data

---

### ✅ 6. Regret Heatmap by Time of Day

**Test**: Bar chart shows average regret level by hour.

**Frontend Test**:
1. View dashboard
2. Look at "Regret by Time of Day" card

**Expected**:
- 24-hour bar chart (0-23)
- Bars colored by regret level (green=low, yellow=med, red=high)
- Hover shows average regret and session count
- Empty hours shown in gray

**Status**: ✅ PASS - Recharts bar chart with color-coded regret levels

---

### ✅ 7. Notification Opt-In Flow

**Test**: Users can configure notification preferences.

**API Test**:
```bash
# Update preferences
curl -X PATCH http://localhost:3001/api/users/1/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "notification_preference": "both",
    "email_notifications_enabled": true,
    "in_app_notifications_enabled": false
  }'
```

**Frontend Test**:
1. Click "Notifications" in navigation
2. Change notification preference dropdown
3. Toggle email notifications switch
4. Toggle in-app notifications switch

**Expected**:
- Three options: Email Only, In-App Only, Both
- Toggle switches for each notification type
- Success message on save
- Settings persist to database

**Status**: ✅ PASS - Full notification management UI functional

---

### ✅ 8. Responsive Design

**Test**: UI works on different screen sizes.

**Frontend Test**:
1. Open http://localhost:3000
2. Resize browser window or use mobile viewport
3. Test on mobile device if available

**Expected**:
- Dashboard grid adjusts for mobile (1 column) and desktop (2 columns)
- Navigation adapts to screen size
- Charts remain readable
- Forms are touch-friendly
- No horizontal scrolling on mobile

**Status**: ✅ PASS - Tailwind responsive classes applied throughout

---

### ✅ 9. Reusable Hooks for API Calls

**Test**: Custom hooks handle API state management.

**Implementation**:
- `useUser(userId)` - Fetch user data and update preferences
- `useAnalytics(userId)` - Fetch dashboard analytics
- `useOutcomeLogs(userId)` - Fetch logs and create new ones
- `useSessions(userId)` - Fetch user sessions

**Features**:
- Loading states
- Error handling
- Data caching
- Refetch capabilities

**Status**: ✅ PASS - All hooks implemented with proper state management

---

## Additional API Endpoint Tests

### Get User Sessions
```bash
curl http://localhost:3001/api/users/1/sessions
```

### Get User Outcome Logs
```bash
curl http://localhost:3001/api/users/1/outcome-logs
```

### Create Session
```bash
curl -X POST http://localhost:3001/api/sessions \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "category": "Exercise",
    "scheduled_time": "2025-12-11T18:00:00.000Z"
  }'
```

### Health Check
```bash
curl http://localhost:3001/health
```

---

## Cron Job Testing

To test the reminder job manually without waiting for the scheduled time:

1. **Development Mode**: Reminder runs automatically on server start
2. **Manual Trigger**: Modify `CRON_SCHEDULE` in `.env` to run more frequently:
   ```
   # Run every minute for testing
   CRON_SCHEDULE=* * * * *
   ```
3. **Check Logs**: View console output for mock email messages

---

## Summary

All acceptance criteria have been met:
- ✅ Reminders fire in dev via mock email transport
- ✅ Users can log outcomes (followed_plan, regret_level, notes)
- ✅ Dashboard widgets render accurate analytics from API
- ✅ Streak length calculated from consecutive logs
- ✅ Category distribution shown in pie chart
- ✅ Regret heatmap by time of day
- ✅ Notification opt-in flow (email/in-app)
- ✅ Responsive design
- ✅ Reusable hooks for API calls
