# Quick Deployment Guide

Deploy FutureYou.chat in under 30 minutes!

## Prerequisites (5 min)

1. Create accounts:
   - ✅ GitHub account (your code is already here)
   - ✅ Vercel account → https://vercel.com/signup
   - ✅ Railway account → https://railway.app/signup
   - ✅ OpenAI account → https://platform.openai.com/signup

2. Get your OpenAI API key:
   - Go to https://platform.openai.com/api-keys
   - Click "Create new secret key"
   - Copy and save it (you'll need it later)

## Step 1: Deploy Backend to Railway (10 min)

1. **Go to Railway**: https://railway.app/new

2. **Deploy from GitHub**:
   - Click "Deploy from GitHub repo"
   - Select this repository
   - Click "Deploy Now"

3. **Configure Settings**:
   - Go to Settings → Change "Root Directory" to: `api`
   - Under "Build", verify:
     - Build Command: `npm install && npm run build`
     - Start Command: `npm start`

4. **Add Persistent Storage**:
   - Go to "Settings" → "Volumes"
   - Click "New Volume"
   - Mount Path: `/data`
   - Click "Add"

5. **Set Environment Variables**:
   - Go to "Variables" tab
   - Click "New Variable" and add each:

   ```
   NODE_ENV=production
   PORT=3001
   DATABASE_PATH=/data/database.db
   OPENAI_API_KEY=sk-your-key-here
   WEB_URL=https://temporary-url.vercel.app
   ```

   (We'll update `WEB_URL` after frontend deployment)

6. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete (2-3 minutes)
   - Copy your Railway URL (looks like: `https://app-name.railway.app`)

7. **Test Backend**:
   - Open: `https://your-app.railway.app/health`
   - You should see: `{"status":"ok","timestamp":"..."}`
   - ✅ Backend is live!

## Step 2: Deploy Frontend to Vercel (5 min)

1. **Go to Vercel**: https://vercel.com/new

2. **Import Project**:
   - Click "Import Git Repository"
   - Select this repository
   - Click "Import"

3. **Configure Project**:
   - Framework Preset: **Vite**
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Output Directory: `dist`

4. **Set Environment Variable**:
   - Click "Environment Variables"
   - Add variable:
     - Name: `VITE_API_URL`
     - Value: `https://your-app.railway.app/api` (use your Railway URL + `/api`)

5. **Deploy**:
   - Click "Deploy"
   - Wait for build (2-3 minutes)
   - Vercel will give you a URL (looks like: `https://your-app.vercel.app`)
   - ✅ Frontend is live!

## Step 3: Connect Frontend & Backend (5 min)

1. **Update Railway CORS**:
   - Go back to Railway project
   - Go to "Variables"
   - Update `WEB_URL` to your Vercel URL:
     ```
     WEB_URL=https://your-app.vercel.app
     ```
   - Railway will automatically redeploy

2. **Wait for Redeploy**:
   - Wait ~2 minutes for Railway to redeploy
   - Check health endpoint is still working

3. **Test Connection**:
   - Open your Vercel URL in browser
   - Open DevTools (F12) → Network tab
   - Refresh page
   - You should see API calls to your Railway backend
   - ✅ Apps are connected!

## Step 4: Test Everything (5 min)

### On Desktop:

1. **Landing Page**:
   - [ ] Page loads without errors
   - [ ] No red errors in console (F12)

2. **Create Session**:
   - [ ] Can create a new decision session
   - [ ] Form submits successfully

3. **Chat Interface**:
   - [ ] Can send a message
   - [ ] Get AI response (may take 5-10 seconds)
   - [ ] Response displays correctly

4. **Dashboard**:
   - [ ] Dashboard loads
   - [ ] Stats display
   - [ ] Charts render

5. **Log Outcome**:
   - [ ] Can log an outcome
   - [ ] Data persists after refresh

### On Mobile:

1. **Open on Phone**:
   - Open your Vercel URL on mobile browser
   - [ ] Page is responsive
   - [ ] Can navigate the app
   - [ ] Can complete basic flow

## 🎉 Success!

Your FutureYou.chat app is now live!

**Your Live URLs**:
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-app.railway.app`

## Troubleshooting

### "Failed to fetch" errors?
- Check `VITE_API_URL` in Vercel points to Railway URL + `/api`
- Check `WEB_URL` in Railway matches Vercel URL exactly
- Check Railway logs for errors

### AI Chat not working?
- Verify `OPENAI_API_KEY` is set correctly in Railway
- Check you have credits in your OpenAI account
- Look at Railway logs for error messages

### Data disappears after deploy?
- Make sure Volume is mounted at `/data` in Railway
- Verify `DATABASE_PATH=/data/database.db` in Railway

### Build fails?
- Check Railway and Vercel build logs
- Verify all dependencies are installed
- Try clearing cache and redeploying

## Next Steps

- [ ] Share your app URL with friends
- [ ] Add custom domain (optional)
- [ ] Monitor usage in Railway and Vercel dashboards
- [ ] Set up email reminders (see DEPLOYMENT.md)
- [ ] Review DEPLOYMENT.md for advanced configuration

## Support

Need help? Check:
- Full guide: [DEPLOYMENT.md](DEPLOYMENT.md)
- Checklist: [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
- Local testing: [QUICKSTART.md](QUICKSTART.md)

---

**Deployed on**: _______________

**Frontend URL**: _______________

**Backend URL**: _______________
