# Mini CRM - Complete Setup Guide

This guide will help you set up the complete Mini CRM system from scratch.

## Step 1: Prerequisites ✅

Before you start, make sure you have installed:

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/
   - Verify installation: `node --version` & `npm --version`

2. **MongoDB**
   - Option A (Local): Download from https://www.mongodb.com/try/download/community
   - Option B (Cloud): Create free account at https://www.mongodb.com/cloud/atlas
   - We recommend MongoDB Atlas (cloud) for beginners

3. **Git** (optional but recommended)
   - Download: https://git-scm.com/

4. **VS Code** (recommended editor)
   - Download: https://code.visualstudio.com/

## Step 2: MongoDB Setup 🗄️

### Option A: MongoDB Atlas (Cloud) - RECOMMENDED FOR BEGINNERS

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Sign up with email
4. Create a new project (name it "crm")
5. Create a cluster (free tier)
6. Set up database access:
   - Click "Database Access"
   - Add a new user (save username & password)
7. Get connection string:
   - Click "Clusters" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your password
8. Save this string for later

### Option B: MongoDB Local Installation

1. Install MongoDB Community Edition for your OS
2. Start MongoDB:
   ```bash
   # On Windows
   mongod
   
   # On Mac
   brew services start mongodb-community
   ```
3. Verify it's running (should show on port 27017)

## Step 3: Clone/Download the Project 📥

**Option A: Using Git**
```bash
git clone https://github.com/yourusername/crm.git
cd crm
```

**Option B: Download ZIP**
1. Download the project as ZIP
2. Extract it to your desired location
3. Navigate to the folder

## Step 4: Backend Setup 🔧

### 4.1 Navigate to Backend Directory
```bash
cd backend
```

### 4.2 Install Dependencies
```bash
npm install
```

This installs: express, mongoose, cors, dotenv, jsonwebtoken, bcrypt

### 4.3 Create Environment File

Create a file named `.env` in the backend folder:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crm
JWT_SECRET=your_super_secret_jwt_key_12345_change_this_in_production
ADMIN_EMAIL=admin@crm.com
ADMIN_PASSWORD=admin123
```

**If using MongoDB Atlas**, replace MongoDB_URI with your connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crm
```

### 4.4 Start Backend Server
```bash
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB connected
```

✅ **Backend is now running!** Don't close this terminal.

## Step 5: Frontend Setup ⚛️

### 5.1 Open New Terminal (Keep Backend Running)

Open another terminal window/tab while keeping the backend running.

### 5.2 Navigate to Frontend Directory
```bash
cd frontend
```

### 5.3 Install Dependencies
```bash
npm install
```

This installs: react, react-dom, react-router-dom, axios

### 5.4 Start Frontend Server
```bash
npm start
```

Expected output:
```
Compiled successfully!
You can now view crm-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

✅ **Frontend is now running!** Browser should open automatically.

## Step 6: First Time Use 🚀

### 6.1 Create Admin Account

1. Open http://localhost:3000
2. Click "Sign Up"
3. Fill in details:
   - Full Name: Your Name
   - Email: admin@example.com
   - Password: secure_password123
4. Click "Create Account"

### 6.2 Login to Dashboard

1. Go back to login page
2. Enter your credentials
3. You should now see the dashboard!

### 6.3 Test the System

**Create Your First Lead:**
1. Click "+ Add Lead" button
2. Fill in sample data:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Phone: +1-555-0123
   - Company: Acme Corp
   - Source: Website
   - Status: New
3. Click "Save Lead"

**Test Form Submission:**
1. Open `http://localhost:3000/lead-form.html` in a new tab
2. Fill in the form
3. Submit it
4. Check your dashboard - new lead should appear!

## Step 7: Project Structure Overview 📁

```
crm/
├── backend/              # Express API server
│   ├── controllers/      # Business logic
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth verification
│   ├── server.js        # Main server file
│   ├── .env             # Configuration (CREATE THIS)
│   └── package.json     # Dependencies
│
├── frontend/            # React web app
│   ├── src/
│   │   ├── components/  # React pages
│   │   ├── App.js       # Main app
│   │   └── index.js     # Entry point
│   ├── public/          # Static files
│   └── package.json     # Dependencies
│
└── README.md            # Documentation
```

## Step 8: Common Commands 💻

### Backend Commands
```bash
cd backend

# Development (with auto-reload)
npm run dev

# Production
npm start
```

### Frontend Commands
```bash
cd frontend

# Development
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Step 9: API Testing with Postman (Optional) 🧪

1. Download Postman: https://www.postman.com/downloads/
2. Import endpoints to test the API
3. Example requests in README.md

## Step 10: Troubleshooting 🐛

### "Cannot connect to MongoDB"
- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas, whitelist your IP address

### "Port 5000 already in use"
```bash
# Kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

### "Module not found errors"
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### "CORS errors"
- Ensure backend is running on port 5000
- Ensure frontend proxy is set in package.json
- Check browser console for specific error

### "Login with CORS issues"
- Make sure `proxy` is set in frontend/package.json:
```json
"proxy": "http://localhost:5000"
```

## Step 11: Deployment (Optional) 🚀

### Deploy Backend to Heroku

1. Create Heroku account: https://www.heroku.com/
2. Install Heroku CLI
3. In backend folder:
```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Deploy Frontend to Vercel

1. Create Vercel account: https://vercel.com/
2. Import your GitHub repo
3. Select `frontend` folder as root
4. Deploy!

## Step 12: Environment Variables Checklist ✅

Backend `.env` file should have:
- ✅ PORT=5000
- ✅ MONGODB_URI=your_connection_string
- ✅ JWT_SECRET=random_secret_string
- ✅ ADMIN_EMAIL & ADMIN_PASSWORD (default creds)

Frontend `.env` file (if needed):
- ✅ REACT_APP_API_URL=http://localhost:5000

## Step 13: Next Steps 📚

After setup is complete:

1. **Explore the UI**
   - Navigate all pages
   - Test filter & search

2. **Create Sample Leads**
   - Add 5-10 test leads
   - Update their statuses
   - Add follow-up notes

3. **Study the Code**
   - Backend API logic
   - Frontend React components
   - Database schemas

4. **Customize It**
   - Add your branding
   - Modify colors/styling
   - Add new features

5. **Deploy It**
   - Push to GitHub
   - Deploy to Heroku/Vercel
   - Share with others

## Getting Help 🆘

1. Check ERROR MESSAGES in browser console (F12)
2. Check SERVER LOGS in terminal
3. Read the README.md for API docs
4. Google the error message
5. Check MongoDB connection

## Success Checklist 🎉

- ✅ Node.js installed
- ✅ MongoDB running
- ✅ Backend server running (port 5000)
- ✅ Frontend running (port 3000)
- ✅ Can create admin account
- ✅ Can login to dashboard
- ✅ Can create leads
- ✅ Can see analytics
- ✅ Can submit form leads

**Congratulations! Your Mini CRM is ready to use! 🎊**

---

## Need Help?

- **Backend Issues**: Check server terminal for error messages
- **Frontend Issues**: Check browser console (F12 → Console tab)
- **Database Issues**: Verify MongoDB connection string
- **Port Issues**: Make sure ports 3000 and 5000 are free

Good luck with your CRM project! 🚀
