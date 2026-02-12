const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const { initializeDemoAdmin } = require('./mockData');

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Using Mock Data (In-Memory Storage)
console.log('✅ Using Mock Data - No database connection needed');

// Initialize demo admin
initializeDemoAdmin();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/leads', require('./routes/leadRoutes'));

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Mini CRM API',
    mode: 'Mock Data (In-Memory)',
    demo: 'Email: admin@demo.com, Password: password'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📍 API: http://localhost:${PORT}`);
  console.log(`📍 Frontend: http://localhost:3000`);
  console.log(`\n💾 Using In-Memory Mock Data`);
  console.log(`📝 Demo Credentials: admin@demo.com / password`);
  console.log(`⚠️  Note: Data resets when you restart the server\n`);
});
