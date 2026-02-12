# 🚀 Mini CRM - Client Lead Management System

A full-stack web application for managing client leads, tracking their status, and storing follow-up notes. Built with **Node.js**, **Express**, **React**, and **MongoDB**.

## 📋 Features

✅ **Lead Management**
- Create, read, update, and delete leads
- Store lead details: name, email, phone, company, source
- Track lead status: new → contacted → qualified → converted → lost

✅ **Follow-up System**
- Add timestamped notes to each lead
- Track communication history
- Never miss a follow-up

✅ **Analytics Dashboard**
- View total leads count
- Track conversion rates
- See leads by status
- Real-time statistics

✅ **Admin Authentication**
- Secure login system
- JWT token-based authentication
- Password hashing with bcrypt

✅ **Search & Filter**
- Filter leads by status
- Search leads by name or email
- Quickly find specific leads

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Frontend
- **React** - UI framework
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crm
JWT_SECRET=your_jwt_secret_key_here_change_in_production
ADMIN_EMAIL=admin@crm.com
ADMIN_PASSWORD=admin123
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🚀 Getting Started

### First Time Setup

1. **Start Backend**: Open terminal and run:
```bash
cd backend
npm install
npm run dev
```

2. **Start Frontend**: Open another terminal and run:
```bash
cd frontend
npm install
npm start
```

3. **Create Admin Account**: 
   - Go to `http://localhost:3000`
   - Click "Sign Up"
   - Create an admin account with your details

4. **Login**: 
   - Use your credentials to log in to the dashboard

### Creating Your First Lead

1. **Via Dashboard**:
   - Click "+ Add Lead" button
   - Fill in lead details
   - Click "Save Lead"

2. **Via Lead Form** (Public submission):
   - Share the form endpoint with clients
   - They can submit their details
   - Lead will appear in your dashboard

## 📡 API Documentation

### Authentication Endpoints

#### Register Admin
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "securepassword",
  "name": "Admin Name"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "securepassword"
}

Response:
{
  "token": "jwt_token_here",
  "admin": {
    "id": "admin_id",
    "email": "admin@example.com",
    "name": "Admin Name"
  }
}
```

### Lead Endpoints

#### Get All Leads
```
GET /api/leads
Authorization: Bearer {token}
Query Parameters:
- status: (new|contacted|qualified|converted|lost)
- search: search term (name or email)
```

#### Get Single Lead
```
GET /api/leads/{leadId}
Authorization: Bearer {token}
```

#### Create Lead (Public)
```
POST /api/leads
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "company": "Acme Corp",
  "source": "website"
}
```

#### Update Lead
```
PUT /api/leads/{leadId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "contacted",
  "phone": "+1234567890",
  "company": "Acme Corp"
}
```

#### Add Note to Lead
```
POST /api/leads/{leadId}/notes
Authorization: Bearer {token}
Content-Type: application/json

{
  "text": "Called the prospect, they are interested"
}
```

#### Delete Lead
```
DELETE /api/leads/{leadId}
Authorization: Bearer {token}
```

#### Get Analytics
```
GET /api/leads/stats/analytics
Authorization: Bearer {token}

Response:
{
  "totalLeads": 50,
  "newLeads": 10,
  "contactedLeads": 15,
  "qualifiedLeads": 12,
  "convertedLeads": 10,
  "lostLeads": 3,
  "conversionRate": "20.00"
}
```

## 📊 Database Schema

### Lead Model
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  phone: String,
  company: String,
  source: String (website|email|phone|referral|social),
  status: String (new|contacted|qualified|converted|lost),
  notes: [{
    text: String,
    createdAt: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Admin Model
```javascript
{
  email: String (unique),
  password: String (hashed),
  name: String,
  createdAt: Date
}
```

## 🔐 Security

- Passwords are hashed using bcrypt
- JWT tokens used for authentication
- Protected API routes require valid token
- Sensitive data is not exposed in API responses
- CORS enabled for frontend communication

## 🌐 Deployment

### Deploy Backend (Heroku/Railway)

1. Create a `.env` file with production values
2. Push to GitHub
3. Connect to Heroku/Railway
4. Set environment variables
5. Deploy

### Deploy Frontend (Vercel/Netlify)

1. Build the production bundle:
```bash
cd frontend
npm run build
```

2. Deploy the `build` folder to Vercel/Netlify

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or cloud connection string is correct
- Update `MONGODB_URI` in `.env` file

### CORS Error
- Backend and frontend ports might conflict
- Ensure proxy is set in `frontend/package.json`

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

## 📝 Lead Workflow

1. **New** - Lead just submitted the form
2. **Contacted** - Admin reached out to the lead
3. **Qualified** - Lead meets business criteria
4. **Converted** - Lead became a paying client
5. **Lost** - Lead is no longer interested

## 💡 Best Practices

- Add notes after each communication
- Update status regularly
- Set reminders for follow-ups
- Track conversion metrics
- Archive old lost leads periodically

## 🚀 Future Enhancements

- Email notifications for new leads
- Automated follow-up reminders
- Lead scoring system
- Integration with email platforms
- Mobile app
- Advanced reporting and analytics
- CSV export/import
- Task management system

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, reach out to the project maintainers or open an issue on GitHub.

---

## 🎯 Next Steps

1. Clone or download this project
2. Follow the installation instructions
3. Set up MongoDB
4. Create your first admin account
5. Start managing leads!

**Happy Lead Management! 🎉**
