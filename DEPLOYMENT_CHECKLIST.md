# Deployment Checklist

Use this checklist to ensure a successful deployment of FutureYou.chat.

## Pre-Deployment

- [ ] Code is committed to GitHub repository
- [ ] All feature branches are merged
- [ ] Local development environment works correctly
- [ ] Run `./scripts/deploy-check.sh` passes all checks
- [ ] Environment variable templates (`.env.example`) are up to date

## Backend Deployment (Railway)

### Setup
- [ ] Railway account created
- [ ] New Railway project created
- [ ] GitHub repository connected to Railway
- [ ] Root directory set to `api`

### Configuration
- [ ] Build command: `npm install && npm run build`
- [ ] Start command: `npm start`
- [ ] Persistent volume created and mounted at `/data`

### Environment Variables
- [ ] `NODE_ENV=production`
- [ ] `PORT=3001` (or Railway's PORT variable)
- [ ] `DATABASE_PATH=/data/database.db`
- [ ] `OPENAI_API_KEY` set (from OpenAI account)
- [ ] `WEB_URL` set (will update after Vercel deployment)
- [ ] `EMAIL_SERVER_HOST` set (optional)
- [ ] `EMAIL_SERVER_PORT` set (optional)
- [ ] `EMAIL_SERVER_USER` set (optional)
- [ ] `EMAIL_SERVER_PASSWORD` set (optional)
- [ ] `EMAIL_FROM` set (optional)
- [ ] `CRON_SCHEDULE` set (optional, defaults to `0 9 * * *`)

### Deployment
- [ ] Deploy button clicked
- [ ] Build completes successfully
- [ ] Railway provides public URL
- [ ] Health endpoint accessible: `https://your-app.railway.app/health`
- [ ] Health endpoint returns `{"status":"ok","timestamp":"..."}`

## Frontend Deployment (Vercel)

### Setup
- [ ] Vercel account created
- [ ] New Vercel project created
- [ ] GitHub repository connected to Vercel
- [ ] Root directory set to `frontend`

### Configuration
- [ ] Framework preset: Other (or Vite)
- [ ] Build command: `npm install && npm run build`
- [ ] Output directory: `dist`
- [ ] Install command: `npm install`

### Environment Variables
- [ ] `VITE_API_URL` set to Railway backend URL + `/api`
  - Example: `https://your-app.railway.app/api`

### Deployment
- [ ] Deploy button clicked
- [ ] Build completes successfully
- [ ] Vercel provides public URL
- [ ] Frontend loads without errors

## Post-Deployment Configuration

### Update Backend CORS
- [ ] Update `WEB_URL` in Railway to Vercel frontend URL
- [ ] Redeploy Railway backend
- [ ] Verify CORS works (no errors in browser console)

### DNS Configuration (Optional)
- [ ] Custom domain configured in Vercel
- [ ] DNS records updated
- [ ] SSL certificate provisioned
- [ ] Custom domain configured in Railway (optional)
- [ ] Update `WEB_URL` to custom domain

## End-to-End Testing

### Basic Functionality
- [ ] Frontend loads on desktop browser
- [ ] Frontend loads on mobile browser
- [ ] No console errors in browser DevTools
- [ ] API calls reach backend successfully

### User Flow Testing
- [ ] Landing page displays correctly
- [ ] Can create a new decision session
- [ ] Decision intake form works
- [ ] Chat interface loads
- [ ] Can send messages to Future-You
- [ ] AI responses stream correctly
- [ ] Can view decision sessions list
- [ ] Dashboard displays analytics
- [ ] Can log outcomes
- [ ] Outcome logging persists to database

### Data Persistence
- [ ] Create a test session
- [ ] Refresh the page
- [ ] Test session still exists
- [ ] Log an outcome
- [ ] Refresh the page  
- [ ] Outcome is still logged

### Mobile Testing
- [ ] Open app on mobile device
- [ ] Test responsive layout
- [ ] Test touch interactions
- [ ] Test full user flow on mobile

### Performance
- [ ] Frontend loads in < 3 seconds
- [ ] API responses in < 1 second
- [ ] No memory leaks visible
- [ ] No excessive network requests

## Monitoring & Maintenance

### Setup Monitoring
- [ ] Railway logs accessible
- [ ] Vercel deployment logs accessible
- [ ] Error tracking configured (optional: Sentry)
- [ ] Uptime monitoring configured (optional: UptimeRobot)

### Documentation
- [ ] Update README with live URLs
- [ ] Document any deployment issues encountered
- [ ] Share credentials with team (secure method)
- [ ] Update DEPLOYMENT.md if steps changed

## Security

- [ ] API keys stored as environment variables (not in code)
- [ ] CORS properly configured
- [ ] HTTPS enabled on both frontend and backend
- [ ] No sensitive data logged in console
- [ ] No API keys visible in client-side code

## Rollback Plan

- [ ] Know how to rollback Railway deployment
- [ ] Know how to rollback Vercel deployment
- [ ] Database backup strategy documented
- [ ] Emergency contact list prepared

## Success Criteria

- [ ] **Live frontend URL works** on desktop and mobile
- [ ] **User can create decision session** end-to-end
- [ ] **Chat with Future-You works** with AI responses
- [ ] **Backend APIs respond correctly** with expected data
- [ ] **All data persists** to production database
- [ ] **No console errors** in production
- [ ] **Mobile experience** is smooth and responsive

---

## Live URLs

After successful deployment, record your URLs here:

- **Frontend URL**: ___________________________
- **Backend URL**: ___________________________
- **API Health Check**: ___________________________
- **Deployment Date**: ___________________________

## Notes

Use this section to record any deployment notes, issues encountered, or configuration quirks:

```
[Add your notes here]
```

---

**Deployment Status**: ⬜ Not Started | ⬜ In Progress | ⬜ Complete | ⬜ Issues

**Last Updated**: _________________
