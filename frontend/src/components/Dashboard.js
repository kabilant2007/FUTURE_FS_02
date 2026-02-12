import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LeadList from './LeadList';
import LeadDetail from './LeadDetail';
import './Dashboard.css';

function Dashboard({ admin, onLogout }) {
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    fetchLeads();
    fetchAnalytics();
  }, [filterStatus, searchTerm]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filterStatus) params.status = filterStatus;
      if (searchTerm) params.search = searchTerm;

      const response = await axios.get('/api/leads', { headers, params });
      setLeads(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/api/leads/stats/analytics', { headers });
      setAnalytics(response.data);
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    }
  };

  const handleLeadSelect = (lead) => {
    setSelectedLead(lead);
    setShowAddForm(false);
  };

  const handleLeadUpdate = async () => {
    fetchLeads();
    fetchAnalytics();
  };

  const handleLogout = () => {
    onLogout();
    window.location.href = '/login';
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-left">
          <h1>Mini CRM</h1>
          <p>Welcome, {admin?.name}!</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <div className="dashboard-content">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="analytics">
            <h3>Analytics</h3>
            {analytics ? (
              <div className="stats">
                <div className="stat-item">
                  <span className="label">Total Leads</span>
                  <span className="value">{analytics.totalLeads}</span>
                </div>
                <div className="stat-item">
                  <span className="label">New</span>
                  <span className="value">{analytics.newLeads}</span>
                </div>
                <div className="stat-item">
                  <span className="label">Contacted</span>
                  <span className="value">{analytics.contactedLeads}</span>
                </div>
                <div className="stat-item">
                  <span className="label">Qualified</span>
                  <span className="value">{analytics.qualifiedLeads}</span>
                </div>
                <div className="stat-item">
                  <span className="label">Converted</span>
                  <span className="value">{analytics.convertedLeads}</span>
                </div>
                <div className="stat-item">
                  <span className="label">Lost</span>
                  <span className="value">{analytics.lostLeads}</span>
                </div>
                <div className="stat-item highlight">
                  <span className="label">Conversion Rate</span>
                  <span className="value">{analytics.conversionRate}%</span>
                </div>
              </div>
            ) : (
              <p>Loading analytics...</p>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="toolbar">
            <div className="search-filter">
              <input
                type="text"
                placeholder="Search leads by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
              >
                <option value="">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="converted">Converted</option>
                <option value="lost">Lost</option>
              </select>
            </div>
            <button
              className="primary add-lead-btn"
              onClick={() => {
                setShowAddForm(!showAddForm);
                setSelectedLead(null);
              }}
            >
              {showAddForm ? 'Cancel' : '+ Add Lead'}
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          {showAddForm ? (
            <LeadDetail isNew={true} onUpdate={handleLeadUpdate} />
          ) : selectedLead ? (
            <LeadDetail lead={selectedLead} onUpdate={handleLeadUpdate} onBack={() => setSelectedLead(null)} />
          ) : (
            <LeadList
              leads={leads}
              loading={loading}
              onSelectLead={handleLeadSelect}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
