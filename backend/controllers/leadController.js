const { leads, generateId } = require('../mockData');

// Get all leads
exports.getLeads = async (req, res) => {
  try {
    const { status, search } = req.query;
    let filtered = [...leads];

    if (status) {
      filtered = filtered.filter(l => l.status === status);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(l =>
        l.firstName.toLowerCase().includes(searchLower) ||
        l.lastName.toLowerCase().includes(searchLower) ||
        l.email.toLowerCase().includes(searchLower)
      );
    }

    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single lead
exports.getLead = async (req, res) => {
  try {
    const lead = leads.find(l => l._id === req.params.id);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.json(lead);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create lead
exports.createLead = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, company, source } = req.body;

    // Check if email already exists
    const existingLead = leads.find(l => l.email === email);
    if (existingLead) {
      return res.status(400).json({ error: 'Lead with this email already exists' });
    }

    const lead = {
      _id: generateId(),
      firstName,
      lastName,
      email,
      phone,
      company,
      source,
      status: 'new',
      notes: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    leads.push(lead);
    res.status(201).json(lead);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update lead
exports.updateLead = async (req, res) => {
  try {
    const { status, phone, company } = req.body;

    const lead = leads.find(l => l._id === req.params.id);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    if (status) lead.status = status;
    if (phone) lead.phone = phone;
    if (company) lead.company = company;
    lead.updatedAt = new Date();

    res.json(lead);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add note to lead
exports.addNote = async (req, res) => {
  try {
    const { text } = req.body;

    const lead = leads.find(l => l._id === req.params.id);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    lead.notes.push({
      text,
      createdAt: new Date(),
    });
    lead.updatedAt = new Date();

    res.json(lead);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete lead
exports.deleteLead = async (req, res) => {
  try {
    const index = leads.findIndex(l => l._id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    leads.splice(index, 1);
    res.json({ message: 'Lead deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get analytics
exports.getAnalytics = async (req, res) => {
  try {
    const totalLeads = leads.length;
    const newLeads = leads.filter(l => l.status === 'new').length;
    const contactedLeads = leads.filter(l => l.status === 'contacted').length;
    const qualifiedLeads = leads.filter(l => l.status === 'qualified').length;
    const convertedLeads = leads.filter(l => l.status === 'converted').length;
    const lostLeads = leads.filter(l => l.status === 'lost').length;

    res.json({
      totalLeads,
      newLeads,
      contactedLeads,
      qualifiedLeads,
      convertedLeads,
      lostLeads,
      conversionRate: totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(2) : 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
