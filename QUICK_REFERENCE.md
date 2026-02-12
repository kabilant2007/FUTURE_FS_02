# ⚡ QUICK REFERENCE CARD

**Mini CRM - Fast Lookup Guide**

---

## 🚀 STARTUP COMMANDS

```bash
# Backend
cd backend && npm run dev

# Frontend (new terminal)
cd frontend && npm start

# Access
http://localhost:3000
```

---

## 📚 DOCS AT A GLANCE

| Need | Read This |
|------|-----------|
| 5-min overview | START_HERE.md |
| Setup help | SETUP_GUIDE.md |
| Full docs | README.md |
| How it works | ARCHITECTURE.md |
| What it does | FEATURES.md |
| Go live | DEPLOYMENT_GUIDE.md |

---

## 🔌 API ENDPOINTS

```
POST   /api/auth/register      # Sign up
POST   /api/auth/login         # Login
GET    /api/leads              # Get all leads
POST   /api/leads              # Create lead
GET    /api/leads/:id          # Get one lead
PUT    /api/leads/:id          # Update lead
POST   /api/leads/:id/notes    # Add note
DELETE /api/leads/:id          # Delete lead
GET    /api/leads/stats/analytics # Analytics
```

---

## 📁 KEY FILES

```
Backend:
  server.js                     - Start here
  models/Lead.js               - Lead fields
  controllers/leadController.js - Lead logic

Frontend:
  App.js                       - Main app
  components/Dashboard.js      - Dashboard
  components/LeadList.js       - Leads table
  components/LeadDetail.js     - Lead details
```

---

## 🎯 LEAD STATUS PIPELINE

```
New → Contacted → Qualified → Converted
                            ↓
                           Lost
```

---

## 👤 LEAD FIELDS

- firstName (required)
- lastName (required)
- email (required, unique)
- phone
- company
- source (website, email, phone, referral, social)
- status (new, contacted, qualified, converted, lost)
- notes (array of timestamped notes)

---

## 🔐 AUTH SETUP

1. Sign up with email/password
2. Password hashed with bcrypt
3. Login returns JWT token
4. Token used for API auth
5. 24-hour token expiration

---

## 📊 ANALYTICS CALCULATED

- Total leads
- Leads by status
- Conversion rate
- Date tracking

---

## ⚙️ ENVIRONMENT VARIABLES

```
PORT=5000
MONGODB_URI=mongodb://...
JWT_SECRET=your_secret_key
ADMIN_EMAIL=admin@crm.com
ADMIN_PASSWORD=admin123
```

---

## 🛡️ SECURITY

✅ Password hashing (bcrypt)  
✅ JWT authentication  
✅ Protected routes  
✅ Input validation  
✅ CORS enabled  

---

## 🎨 CUSTOMIZE

- **Colors**: Edit `.css` files
- **Fields**: Edit `models/Lead.js`
- **Endpoints**: Add to `routes/`
- **UI**: Modify React components

---

## 🚀 DEPLOY

```
Backend:  Heroku/Railway
Frontend: Vercel/Netlify
Database: MongoDB Atlas
```

See DEPLOYMENT_GUIDE.md for details.

---

## ❌ TROUBLESHOOTING

| Problem | Solution |
|---------|----------|
| Port in use | Kill process or use different port |
| MongoDB error | Check connection string in .env |
| CORS error | Ensure backend/frontend on correct ports |
| Module error | Run `npm install` in folder |
| Login error | Verify MongoDB is running |

---

## 📞 HELP

1. Check SETUP_GUIDE.md troubleshooting section
2. Read README.md API docs
3. Review browser console (F12)
4. Check server logs
5. See FEATURES.md for capabilities

---

## ✅ SUCCESS CHECKLIST

- ✅ Node.js installed
- ✅ MongoDB running
- ✅ Backend started (port 5000)
- ✅ Frontend started (port 3000)
- ✅ Can login/signup
- ✅ Can create leads
- ✅ Can see analytics

---

## 🎯 NEXT STEPS

1. **Now**: Run SETUP_GUIDE.md
2. **Today**: Create test leads
3. **Week**: Deploy to production
4. **Month**: Customize and enhance

---

## 📱 RESPONSIVE DESIGN

Works on:
- ✅ Desktop
- ✅ Tablet
- ✅ Mobile

---

## 🔐 PRODUCTION BEFORE GO-LIVE

- [ ] Change JWT_SECRET
- [ ] Update MongoDB connection
- [ ] Enable HTTPS
- [ ] Set CORS origins
- [ ] Test thoroughly
- [ ] Backup data
- [ ] Set up monitoring

---

## 💡 TIPS

1. Add 5 test leads first
2. Customize colors to match brand
3. Deploy to free tier first
4. Monitor logs in production
5. Plan feature enhancements

---

## 🎊 YOU'RE ALL SET!

Everything is ready to use.

**Start with**: SETUP_GUIDE.md

**Questions?** See: START_HERE.md

**Deploy?** See: DEPLOYMENT_GUIDE.md

---

**Happy CRM building! 🚀**
