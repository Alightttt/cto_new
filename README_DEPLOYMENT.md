# FutureYou.chat - Deployment Ready

This repository contains a complete, production-ready application for deploying FutureYou.chat.

## 🚀 Quick Deploy (30 minutes)

Want to get your app live fast? Follow the [Quick Deployment Guide](DEPLOY_QUICK_START.md).

**TL;DR:**
1. Deploy backend to Railway (with persistent storage)
2. Deploy frontend to Vercel
3. Connect them with environment variables
4. Test on mobile and desktop
5. Share your live URL! 🎉

## 📚 Documentation

### For Deployment
- **[DEPLOY_QUICK_START.md](DEPLOY_QUICK_START.md)** - Deploy in 30 minutes (recommended for first deploy)
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Comprehensive deployment guide with all details
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Step-by-step deployment checklist

### For Development
- **[QUICKSTART.md](QUICKSTART.md)** - Get the app running locally in 5 minutes
- **[README.md](README.md)** - Application features and architecture
- **[TESTING.md](TESTING.md)** - Testing instructions
- **[IMPLEMENTATION.md](IMPLEMENTATION.md)** - Implementation details

## 🏗️ Architecture

```
FutureYou.chat
├── api/                    # Backend API (Node.js + Express + SQLite)
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── models/        # Database models
│   │   ├── services/      # Business logic
│   │   ├── jobs/          # Cron jobs (reminders)
│   │   └── index.ts       # Server entry point
│   └── package.json
│
├── frontend/              # Frontend app (React + Vite + Tailwind)
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── services/     # API client
│   │   ├── hooks/        # React hooks
│   │   └── types/        # TypeScript types
│   └── package.json
│
└── Configuration Files
    ├── vercel.json        # Vercel deployment config
    ├── railway.json       # Railway deployment config
    ├── nixpacks.toml      # Railway build config
    └── Procfile           # Process file
```

## 🎯 Deployment Targets

### Frontend → Vercel
- **Why**: Free tier, great DX, automatic HTTPS, global CDN
- **What**: Deploys the `frontend/` directory
- **Build**: `npm install && npm run build`
- **Output**: Static files served from `dist/`

### Backend → Railway
- **Why**: Free $5/month credit, persistent storage, easy PostgreSQL if needed
- **What**: Deploys the `api/` directory
- **Build**: `npm install && npm run build`
- **Run**: Node.js server with SQLite database

## 🔧 Environment Variables

### Required for Backend (Railway)
```bash
NODE_ENV=production
DATABASE_PATH=/data/database.db
OPENAI_API_KEY=sk-your-key-here
WEB_URL=https://your-frontend.vercel.app
```

### Required for Frontend (Vercel)
```bash
VITE_API_URL=https://your-backend.railway.app/api
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete list of variables.

## ✅ Pre-Deployment Checklist

Before deploying, make sure:

- [x] Code is in GitHub repository
- [x] Local development works (`npm run dev:api` and `npm run dev:frontend`)
- [x] API builds successfully (`cd api && npm run build`)
- [x] Frontend builds successfully (`cd frontend && npm run build`)
- [x] You have accounts on Vercel and Railway
- [x] You have an OpenAI API key
- [ ] Review [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)

Run the pre-flight check:
```bash
npm run deploy:check
```

## 🧪 Testing Deployment

After deployment, test these critical paths:

1. **Health Check**: `https://your-backend.railway.app/health` returns OK
2. **Frontend Loads**: Visit your Vercel URL, no console errors
3. **Create Session**: Can create a decision session
4. **AI Chat**: Can chat with Future-You and get responses
5. **Data Persists**: Refresh page, data is still there
6. **Mobile Works**: Test on mobile browser

## 📱 Mobile Access

Once deployed, your app will be accessible from:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Android Chrome)
- Tablets
- Any device with internet connection

The app is fully responsive and mobile-optimized.

## 💰 Cost Estimate

### Free Tier (MVP)
- **Vercel**: Free (100GB bandwidth/month)
- **Railway**: $5 credit/month (includes compute + storage)
- **OpenAI**: Pay-as-you-go (~$0.002 per 1K tokens)

**Total**: ~$5-10/month for small usage

### Scaling Up
As your user base grows:
- 1,000 users: ~$20-50/month
- 10,000 users: ~$200-500/month

See [DEPLOYMENT.md](DEPLOYMENT.md) for scaling considerations.

## 🆘 Getting Help

### Common Issues

**"Cannot reach backend"**
- Check CORS configuration (WEB_URL in Railway)
- Verify VITE_API_URL in Vercel is correct
- Check Railway logs for errors

**"AI not responding"**
- Verify OPENAI_API_KEY is set
- Check OpenAI account has credits
- Review Railway logs

**"Data lost after deploy"**
- Ensure persistent volume is mounted at `/data`
- Verify DATABASE_PATH points to volume

### Support Resources
1. Check [DEPLOYMENT.md](DEPLOYMENT.md) troubleshooting section
2. Review Railway and Vercel logs
3. Test API endpoints with curl/Postman
4. Verify all environment variables are set

## 🎓 Learn More

### About the Tech Stack
- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **Express**: https://expressjs.com
- **Vercel**: https://vercel.com/docs
- **Railway**: https://docs.railway.app

### About the Features
See [README.md](README.md) for detailed feature documentation.

## 📄 License

MIT License - see [LICENSE](LICENSE) file.

---

## 🚦 Ready to Deploy?

Choose your path:

1. **Fast Track** (30 min): Follow [DEPLOY_QUICK_START.md](DEPLOY_QUICK_START.md)
2. **Detailed** (1 hour): Follow [DEPLOYMENT.md](DEPLOYMENT.md)
3. **Checklist** (guided): Use [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)

All paths lead to the same result: a live, working FutureYou.chat app! 🎉

**Questions?** Review the docs above or check the troubleshooting sections.

**Ready?** Let's deploy! → [DEPLOY_QUICK_START.md](DEPLOY_QUICK_START.md)
