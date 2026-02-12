# Mini CRM - Deployment Guide

Complete guide to deploy your Mini CRM to production.

## 🚀 Deployment Options

### Option 1: Heroku (Backend) + Vercel (Frontend) - EASIEST

#### Prerequisites
- GitHub account
- Heroku account (free tier available)
- Vercel account (free tier available)
- MongoDB Atlas account (free tier)

#### Step 1: Set Up MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create account and project
3. Create a cluster (free tier)
4. Create a database user
5. Get connection string

#### Step 2: Deploy Backend to Heroku

1. Go to https://www.heroku.com
2. Sign up for free account
3. Create new app (e.g., "my-crm-backend")
4. Connect your GitHub repository
5. In "Settings":
   - Add Config Vars:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `JWT_SECRET`: Generate random secret (use: `node -e "console.log(require('crypto').randomBytes(20).toString('hex'))"`)
     - `PORT`: 5000
6. Click "Deploy Branch"
7. Wait for deployment

#### Step 3: Deploy Frontend to Vercel

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. In "Build & Deploy Settings":
   - Framework: Next.js (or create-react-app)
   - Root Directory: `frontend`
6. Click "Deploy"
7. In Environment Variables, add:
   - `REACT_APP_API_URL`: Your Heroku backend URL (e.g., https://my-crm-backend.herokuapp.com)

#### Step 4: Update Frontend API URL

Update frontend to use production backend:

In `frontend/src/components/Dashboard.js`:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```

---

### Option 2: Railway + Vercel

#### Backend on Railway

1. Go to https://railway.app
2. Create account with GitHub
3. Create new project → Deploy from GitHub
4. Select your repository
5. In variables:
   - `MONGODB_URI`: MongoDB Atlas connection string
   - `JWT_SECRET`: Random secret key
   - `PORT`: 5000
6. Deploy

#### Frontend on Vercel
(Same as Option 1 Step 3)

---

### Option 3: AWS (Full Control)

#### For Backend (EC2)
1. Launch EC2 instance
2. Install Node.js
3. Clone repository
4. Install dependencies
5. Use PM2 for process management
6. Set up Nginx reverse proxy
7. Enable SSL with Let's Encrypt

#### For Frontend (S3 + CloudFront)
1. Build React app: `npm run build`
2. Upload `build` folder to S3
3. Set up CloudFront distribution
4. Enable SSL

---

### Option 4: DigitalOcean (Affordable)

#### Droplet Setup
1. Create DigitalOcean account
2. Create new Droplet (Ubuntu)
3. SSH into droplet
4. Install Node.js: `curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -`
5. Install npm: `sudo apt install nodejs`
6. Clone your repository
7. Set up environment files
8. Use PM2: `npm install -g pm2`
9. Start app: `pm2 start server.js`
10. Configure Nginx as reverse proxy

---

## 🔐 Production Security Checklist

Before deploying:

### Environment Variables
- ✅ Change `JWT_SECRET` to random, long string
- ✅ Use MongoDB Atlas (never expose local DB)
- ✅ Keep `.env` file out of version control
- ✅ Use environment-specific configs

### API Security
- ✅ Enable HTTPS/SSL
- ✅ Set proper CORS origins (not *)
- ✅ Implement rate limiting
- ✅ Validate all inputs
- ✅ Use secure headers (helmet.js)

### Database Security
- ✅ Enable database authentication
- ✅ Use strong passwords
- ✅ Whitelist IP addresses
- ✅ Regular backups
- ✅ Enable audit logging

### Frontend Security
- ✅ Remove console.logs
- ✅ Use production build
- ✅ Enable HTTPS only
- ✅ CSP headers
- ✅ Secure cookie flags

---

## 📊 Production Deployment Command Checklist

### Build Backend for Production
```bash
cd backend
npm install
npm run build  # If you have build script
```

### Build Frontend for Production
```bash
cd frontend
npm install
npm run build
# This creates optimized production build in 'build' folder
```

### Local Production Testing
```bash
# Build frontend
cd frontend
npm run build

# Serve locally
npx serve build

# Test backend API
curl http://localhost:5000/api/leads
```

---

## 📱 Domain & DNS Setup

1. **Buy domain** from GoDaddy, Namecheap, etc.
2. **Point DNS** to your hosting provider
3. **Enable SSL** (Let's Encrypt for free)
4. **Configure subdomain** for API if needed:
   - api.yourdomain.com → Backend
   - yourdomain.com → Frontend

---

## 🔄 CI/CD Setup (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install backend dependencies
        run: cd backend && npm install
      
      - name: Install frontend dependencies
        run: cd frontend && npm install
      
      - name: Build frontend
        run: cd frontend && npm run build
      
      - name: Deploy to Heroku
        env:
          HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
        run: |
          git push heroku main
```

---

## 📈 Monitoring & Maintenance

### Set Up Monitoring
1. Use Sentry for error tracking
2. Use DataDog for performance monitoring
3. Set up uptime monitoring
4. Email alerts for critical errors

### Regular Maintenance
- Monitor error logs daily
- Back up database weekly
- Update dependencies monthly
- Review security patches quarterly
- Check performance metrics weekly

---

## 🆘 Production Troubleshooting

### App Won't Start After Deployment
```bash
# Check logs
heroku logs --tail

# Restart dyno
heroku restart
```

### Database Connection Issues
- Verify connection string
- Whitelist IP address in MongoDB Atlas
- Check network connectivity
- Verify credentials

### CORS Errors in Production
```javascript
// Update to production domain
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true
}));
```

### Performance Issues
- Enable database indexing
- Use caching (Redis)
- Optimize images
- Minify CSS/JS
- Enable gzip compression

---

## 📊 Production Performance Tips

1. **Database**
   - Add indexes on frequently queried fields
   - Use connection pooling
   - Archive old data

2. **API**
   - Implement pagination
   - Use caching headers
   - Enable compression

3. **Frontend**
   - Lazy load components
   - Optimize bundle size
   - Use CDN for assets

4. **Infrastructure**
   - Use load balancing
   - Auto-scaling enabled
   - Regional deployment

---

## 🎯 Cost Estimation (Monthly)

### Budget Option ($0-10/month)
- Backend: Heroku free tier OR Railway free tier
- Frontend: Vercel free tier
- Database: MongoDB Atlas free tier
- Total: **FREE** → Limited to ~3 apps

### Starter Option ($10-30/month)
- Backend: Heroku Eco Dyno ($7/month)
- Frontend: Vercel free
- Database: MongoDB Atlas free
- Domain: $12/year = $1/month
- Total: **~$8/month**

### Standard Option ($30-100/month)
- Backend: Digital Ocean Droplet ($6/month)
- Frontend: Vercel Pro ($20/month)
- Database: MongoDB shared tier ($57/month)
- Domain: $1/month
- Total: **~$84/month**

---

## ✅ Pre-Launch Checklist

- ✅ All environment variables set
- ✅ Database backed up
- ✅ SSL certificate installed
- ✅ Error logging configured
- ✅ Monitoring alerts set
- ✅ Load testing done
- ✅ Security audit complete
- ✅ Documentation updated
- ✅ Team trained
- ✅ Rollback plan ready

---

## 🚀 Launch Day Steps

1. Final database backup
2. Run smoke tests
3. Deploy to staging first
4. Monitor staging 24 hours
5. Deploy to production
6. Monitor closely for 24 hours
7. Be ready to rollback
8. Notify users
9. Gather feedback
10. Plan improvements

---

## 📞 Deployment Support

- Heroku Docs: https://devcenter.heroku.com/
- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- Node.js Best Practices: https://nodejs.org/en/docs/guides/nodejs-doc-style-guide/

---

## 🎉 Congratulations!

Your Mini CRM is now in production! 🚀

Monitor, maintain, and continuously improve.

**Next Step**: Set up monitoring and create a maintenance schedule.

Good luck! 🎊
