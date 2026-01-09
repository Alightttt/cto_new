# FutureYou.chat Production Deployment Guide

This guide walks you through deploying FutureYou.chat to production using:
- **Frontend**: Vercel (free tier)
- **Backend**: Railway (free tier with persistent storage)

## Prerequisites

- GitHub account
- Vercel account (sign up at https://vercel.com)
- Railway account (sign up at https://railway.app)
- OpenAI API key (for AI chat functionality)

## Part 1: Deploy Backend API to Railway

### 1.1 Create Railway Project

1. Go to https://railway.app and log in
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Connect your GitHub account if not already connected
5. Select your repository

### 1.2 Configure Build Settings

Railway will auto-detect the Node.js app. Configure:

**Root Directory**: `api`

**Build Command**: 
```bash
npm install && npm run build
```

**Start Command**:
```bash
npm start
```

### 1.3 Add Environment Variables

In Railway project settings, add these environment variables:

```bash
NODE_ENV=production
PORT=3001

# Database - Railway will use SQLite with persistent storage
DATABASE_PATH=/data/database.db

# Email Configuration (optional - for reminders)
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email@gmail.com
EMAIL_SERVER_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@futureyou.chat

# LLM API Key (required for chat)
OPENAI_API_KEY=your-openai-api-key-here

# Cron Schedule for reminders (optional, default: 9 AM daily)
CRON_SCHEDULE=0 9 * * *

# CORS - Allow frontend domain
WEB_URL=https://your-frontend-domain.vercel.app
```

### 1.4 Configure Persistent Storage

1. In Railway project, go to "Settings"
2. Under "Volumes", click "Add Volume"
3. Mount path: `/data`
4. This ensures your SQLite database persists across deployments

### 1.5 Deploy

1. Click "Deploy" in Railway
2. Wait for build to complete
3. Railway will provide a public URL like: `https://your-app.railway.app`
4. Test the health endpoint: `https://your-app.railway.app/health`

## Part 2: Deploy Frontend to Vercel

### 2.1 Import Project

1. Go to https://vercel.com and log in
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Vercel will auto-detect the setup

### 2.2 Configure Build Settings

**Framework Preset**: Other

**Root Directory**: `frontend`

**Build Command**:
```bash
npm install && npm run build
```

**Output Directory**: `dist`

**Install Command**: 
```bash
npm install
```

### 2.3 Add Environment Variables

In Vercel project settings → Environment Variables, add:

```bash
VITE_API_URL=https://your-app.railway.app/api
```

Replace `your-app.railway.app` with your actual Railway backend URL.

### 2.4 Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Vercel will provide a public URL like: `https://your-app.vercel.app`
4. Visit the URL to see your app live!

## Part 3: Connect Frontend to Backend

### 3.1 Update Backend CORS

Go back to Railway and update the `WEB_URL` environment variable with your Vercel URL:

```bash
WEB_URL=https://your-app.vercel.app
```

Then redeploy the Railway app.

### 3.2 Update Frontend API URL

If you haven't already, ensure the frontend has the correct API URL in Vercel environment variables:

```bash
VITE_API_URL=https://your-app.railway.app/api
```

## Part 4: Test End-to-End

### 4.1 Basic Health Check

1. Visit your Vercel URL (frontend)
2. Open browser DevTools → Network tab
3. Check that API calls are going to your Railway backend

### 4.2 Test User Flow

1. **Landing Page**: Should load without errors
2. **Create Session**: Try creating a new decision session
3. **Chat**: Test the Future-You chat interface
4. **View Responses**: Check that AI responses stream correctly
5. **Dashboard**: View your sessions and outcomes
6. **Log Outcome**: Try logging an outcome for a session

### 4.3 Test on Mobile

1. Open the Vercel URL on your mobile device
2. Test the responsive design
3. Try the full user flow on mobile

## Environment Variables Reference

### Backend (Railway)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NODE_ENV` | Yes | Environment mode | `production` |
| `PORT` | Yes | Server port | `3001` |
| `DATABASE_PATH` | Yes | SQLite database path | `/data/database.db` |
| `OPENAI_API_KEY` | Yes | OpenAI API key for chat | `sk-...` |
| `WEB_URL` | Yes | Frontend URL for CORS | `https://app.vercel.app` |
| `EMAIL_SERVER_HOST` | No | SMTP host | `smtp.gmail.com` |
| `EMAIL_SERVER_PORT` | No | SMTP port | `587` |
| `EMAIL_SERVER_USER` | No | SMTP username | `user@gmail.com` |
| `EMAIL_SERVER_PASSWORD` | No | SMTP password | `app-password` |
| `EMAIL_FROM` | No | From email address | `noreply@app.com` |
| `CRON_SCHEDULE` | No | Reminder schedule | `0 9 * * *` |

### Frontend (Vercel)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `VITE_API_URL` | Yes | Backend API URL | `https://api.railway.app/api` |

## Troubleshooting

### Frontend can't reach backend

**Symptoms**: Network errors in browser console, "Failed to fetch" errors

**Solutions**:
1. Check that `VITE_API_URL` in Vercel points to correct Railway URL
2. Verify Railway backend is running (check health endpoint)
3. Check browser console for CORS errors
4. Ensure `WEB_URL` in Railway matches your Vercel domain

### Database resets on deploy

**Symptoms**: Users/sessions disappear after Railway redeploy

**Solutions**:
1. Ensure persistent volume is configured in Railway
2. Verify `DATABASE_PATH=/data/database.db` points to volume mount
3. Check Railway logs for database initialization messages

### AI Chat not working

**Symptoms**: Chat responses fail, errors in console

**Solutions**:
1. Verify `OPENAI_API_KEY` is set in Railway
2. Check Railway logs for API errors
3. Ensure OpenAI API key has credits/valid

### Build failures

**Frontend build fails**:
1. Check that build command includes `npm install`
2. Verify all dependencies are in `package.json`
3. Check Vercel build logs for specific errors

**Backend build fails**:
1. Ensure TypeScript compiles without errors locally
2. Check Railway build logs
3. Verify all dependencies are listed

## Scaling Considerations

### Current Setup (MVP/Free Tier)
- SQLite database (single file)
- No load balancing
- Limited concurrent users
- Railway free tier limits

### Future Improvements

When you need to scale:

1. **Database**: Migrate to PostgreSQL
   - Railway offers PostgreSQL databases
   - Better for concurrent users
   - More reliable for production

2. **File Storage**: Move to cloud storage
   - AWS S3 for user uploads
   - CDN for static assets

3. **Caching**: Add Redis
   - Cache frequent queries
   - Session management
   - Rate limiting

4. **Monitoring**: Add observability
   - Error tracking (Sentry)
   - Performance monitoring (Datadog)
   - Uptime monitoring

## Cost Estimate

### Free Tier (Sufficient for MVP)
- Vercel: Free (up to 100GB bandwidth)
- Railway: $5/month credit (includes compute + storage)
- OpenAI: Pay per use (~$0.002 per 1K tokens)

### Estimated Monthly Costs
- **100 users**: ~$5-10/month
- **1000 users**: ~$20-50/month
- **10000 users**: ~$200-500/month (need to scale up)

## Support

If you encounter issues:

1. Check Railway logs: `railway logs`
2. Check Vercel deployment logs in dashboard
3. Test API endpoints directly with curl/Postman
4. Verify all environment variables are set correctly

## Live URLs

After deployment, update this section with your live URLs:

- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-app.railway.app
- **API Health**: https://your-app.railway.app/health

---

**Congratulations!** 🎉 Your FutureYou.chat app is now live and accessible from any device!
