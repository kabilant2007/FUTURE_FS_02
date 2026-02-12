# Mini CRM - Client Lead Management System

A complete full-stack CRM application for managing client leads from website contact forms, tracking their status, and managing follow-ups.

## 📁 Project Structure

```
crm/
├── backend/
│   ├── controllers/
│   │   ├── authController.js      # Admin authentication logic
│   │   └── leadController.js      # Lead management logic
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT verification middleware
│   ├── models/
│   │   ├── Admin.js               # Admin schema with password hashing
│   │   └── Lead.js                # Lead schema with full details
│   ├── routes/
│   │   ├── authRoutes.js          # /api/auth endpoints
│   │   └── leadRoutes.js          # /api/leads endpoints
│   ├── server.js                  # Express server setup
│   ├── package.json               # Backend dependencies
│   ├── .env.example               # Environment variables template
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js           # Admin login/signup
│   │   │   ├── Login.css
│   │   │   ├── Dashboard.js       # Main dashboard with analytics
│   │   │   ├── Dashboard.css
│   │   │   ├── LeadList.js        # Leads table view
│   │   │   ├── LeadList.css
│   │   │   ├── LeadDetail.js      # Lead detail view with notes
│   │   │   └── LeadDetail.css
│   │   ├── App.js                 # Main React app
│   │   ├── App.css
│   │   ├── index.js               # React entry point
│   │   └── index.css              # Global styles
│   ├── public/
│   │   └── index.html             # HTML entry point
│   ├── package.json               # Frontend dependencies
│   └── .gitignore
│
├── README.md                       # This file
└── .gitignore
```

## 🌟 Key Features

### For Admin Users
- ✅ Secure login/registration
- ✅ View all leads in a clean table
- ✅ Search leads by name or email
- ✅ Filter leads by status
- ✅ Update lead information
- ✅ Change lead status (new → contacted → qualified → converted → lost)
- ✅ Add follow-up notes with timestamps
- ✅ View analytics and conversion rates
- ✅ Delete leads

### For Lead Submissions
- ✅ Public API endpoint for form submissions
- ✅ Automatic lead creation
- ✅ Source tracking (website, email, phone, referral, social)

## 🏗️ Architecture

### Backend Architecture
```
API Request
    ↓
Routes (Express)
    ↓
Middleware (Auth check)
    ↓
Controllers (Business logic)
    ↓
Models (Mongoose)
    ↓
MongoDB (Data storage)
```

### Frontend Architecture
```
User Interface
    ↓
React Components
    ↓
Axios API Calls
    ↓
Backend APIs
    ↓
Database
```

## 🔑 Key REST Endpoints

### Authentication
- `POST /api/auth/register` - Create admin account
- `POST /api/auth/login` - Login with credentials

### Leads Management
- `GET /api/leads` - Get all leads (with filters)
- `POST /api/leads` - Create new lead (public)
- `GET /api/leads/:id` - Get single lead details
- `PUT /api/leads/:id` - Update lead info
- `POST /api/leads/:id/notes` - Add follow-up note
- `DELETE /api/leads/:id` - Delete lead
- `GET /api/leads/stats/analytics` - Get lead statistics

## 💾 Database Models

### Lead Model
Stores client information with status tracking and notes history:
- Personal info: firstName, lastName, email, phone
- Business info: company, source
- Status: new, contacted, qualified, converted, lost
- Notes: Array of timestamped follow-up notes
- Timestamps: createdAt, updatedAt

### Admin Model
Stores admin account information:
- email: Unique identifier
- password: Hashed with bcrypt
- name: Admin full name
- createdAt: Account creation date

## 🔒 Security Features

1. **Password Hashing**: Uses bcrypt to securely hash admin passwords
2. **JWT Authentication**: Token-based authentication for protected routes
3. **Protected Routes**: All lead management endpoints require valid JWT token
4. **Email Uniqueness**: Prevents duplicate accounts and leads
5. **Public Lead Creation**: Public users can submit leads without authentication

## 🎯 User Workflows

### Admin Registration & Login
1. Admin clicks "Sign Up"
2. Fills in name, email, password
3. Password gets hashed and stored
4. Admin logs in with credentials
5. JWT token generated for authenticated sessions

### Lead Management Workflow
1. Admin views leads dashboard
2. Can search or filter leads
3. Clicks on lead to view details
4. Updates lead status as communication progresses
5. Adds notes for each interaction
6. Tracks conversion from lead to client

### Lead Submission (Public)
1. Website visitor fills contact form
2. Form submits to `POST /api/leads`
3. Lead created in database
4. Appears in admin dashboard as "new"
5. Admin can then track and manage

## 🚀 Quick Start Commands

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm start
```

## 📊 Sample Lead Data

```javascript
{
  firstName: "Jane",
  lastName: "Smith",
  email: "jane@example.com",
  phone: "+1-555-0123",
  company: "Tech Corp",
  source: "website",
  status: "contacted",
  notes: [
    {
      text: "Interested in our premium package",
      createdAt: "2024-01-15T10:30:00Z"
    },
    {
      text: "Following up next week",
      createdAt: "2024-01-16T14:45:00Z"
    }
  ]
}
```

## 🎓 Learning Outcomes

By building this CRM, you'll learn:

✅ **Backend Development**
- Express.js API design
- MongoDB data modeling
- JWT authentication
- Middleware patterns
- RESTful API design

✅ **Frontend Development**
- React component architecture
- State management
- React Router navigation
- API integration with Axios
- Form handling

✅ **Full-Stack Concepts**
- Database-API-Frontend integration
- Authentication flows
- Data validation
- Error handling
- Production-ready code patterns

## 📈 Analytics Dashboard

Shows real-time metrics:
- **Total Leads**: All leads in system
- **New**: Leads not yet contacted
- **Contacted**: Outreach initiated
- **Qualified**: Meets business criteria
- **Converted**: Became paying clients
- **Lost**: No longer interested
- **Conversion Rate**: Percentage of leads converted

## 🌍 Real-World Applications

This CRM system mirrors production systems used by:
- Marketing agencies
- Freelancers
- SaaS startups
- Real estate companies
- Sales teams
- Consulting firms

## 🤝 Contributing

To improve this project:
1. Test the application thoroughly
2. Report any bugs
3. Suggest new features
4. Submit pull requests
5. Share feedback

## 📝 License

This project is open source and free to use.

---

**Start managing your leads professionally today! 🚀**

For detailed setup instructions, see the main [README.md](./README.md)
