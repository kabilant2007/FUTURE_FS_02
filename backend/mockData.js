// Mock database - stores data in memory
// This resets when you restart the server
const bcrypt = require('bcrypt');

let admins = [];

let leads = [
  {
    _id: 'lead1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1-555-0123',
    company: 'Tech Corp',
    source: 'website',
    status: 'new',
    notes: [],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'lead2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phone: '+1-555-0124',
    company: 'Design Inc',
    source: 'email',
    status: 'contacted',
    notes: [
      {
        text: 'Called, interested in our services',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'lead3',
    firstName: 'Bob',
    lastName: 'Johnson',
    email: 'bob@example.com',
    phone: '+1-555-0125',
    company: 'Startup Hub',
    source: 'referral',
    status: 'qualified',
    notes: [
      {
        text: 'Meets all criteria',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        text: 'Ready for proposal',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'lead4',
    firstName: 'Alice',
    lastName: 'Williams',
    email: 'alice@example.com',
    phone: '+1-555-0126',
    company: 'Marketing Pro',
    source: 'social',
    status: 'converted',
    notes: [
      {
        text: 'Converted to client',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'lead5',
    firstName: 'Charlie',
    lastName: 'Brown',
    email: 'charlie@example.com',
    phone: '+1-555-0127',
    company: 'Lost Inc',
    source: 'website',
    status: 'lost',
    notes: [
      {
        text: 'No response after follow-ups',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'lead6',
    firstName: 'Diana',
    lastName: 'Martinez',
    email: 'diana@example.com',
    phone: '+1-555-0128',
    company: 'Cloud Solutions',
    source: 'phone',
    status: 'new',
    notes: [],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'lead7',
    firstName: 'Edward',
    lastName: 'Taylor',
    email: 'edward@example.com',
    phone: '+1-555-0129',
    company: 'Business Analytics',
    source: 'referral',
    status: 'contacted',
    notes: [
      {
        text: 'Email sent with pricing',
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      },
      {
        text: 'Waiting for response',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'lead8',
    firstName: 'Fiona',
    lastName: 'Anderson',
    email: 'fiona@example.com',
    phone: '+1-555-0130',
    company: 'Digital Agency',
    source: 'website',
    status: 'qualified',
    notes: [
      {
        text: 'Budget confirmed',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        text: 'Demo scheduled for tomorrow',
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
  },
  {
    _id: 'lead9',
    firstName: 'George',
    lastName: 'Wilson',
    email: 'george@example.com',
    phone: '+1-555-0131',
    company: 'Enterprise Corp',
    source: 'email',
    status: 'new',
    notes: [],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'lead10',
    firstName: 'Hannah',
    lastName: 'Lee',
    email: 'hannah@example.com',
    phone: '+1-555-0132',
    company: 'Tech Innovations',
    source: 'social',
    status: 'converted',
    notes: [
      {
        text: 'Contract signed',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        text: 'Implementation started',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
];

module.exports = {
  admins,
  leads,
  // Helper to generate IDs
  generateId: () => Math.random().toString(36).substr(2, 9),
  // Initialize demo admin on startup
  initializeDemoAdmin: async () => {
    // Check if demo admin already exists
    if (admins.length === 0) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password', salt);
      
      admins.push({
        _id: 'admin1',
        email: 'ssanketsathish@gmail.com',
        password: hashedPassword,
        name: 'S SANKET',
      });
      console.log('✅ Demo admin created: ssanketsathish@gmail.com / password');
    }
  },
};
