import React from 'react';
import './LeadList.css';

function LeadList({ leads, loading, onSelectLead }) {
  if (loading) {
    return <div className="leads-loading">Loading leads...</div>;
  }

  if (leads.length === 0) {
    return <div className="no-leads">No leads found</div>;
  }

  const getStatusColor = (status) => {
    const colors = {
      new: '#3498db',
      contacted: '#f39c12',
      qualified: '#9b59b6',
      converted: '#27ae60',
      lost: '#e74c3c',
    };
    return colors[status] || '#95a5a6';
  };

  return (
    <div className="leads-container">
      <table className="leads-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Source</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id} onClick={() => onSelectLead(lead)} className="lead-row">
              <td className="name-cell">
                {lead.firstName} {lead.lastName}
              </td>
              <td>{lead.email}</td>
              <td>{lead.phone || '-'}</td>
              <td>{lead.company || '-'}</td>
              <td>
                <span className="source-badge">{lead.source}</span>
              </td>
              <td>
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(lead.status) }}
                >
                  {lead.status}
                </span>
              </td>
              <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
              <td onClick={(e) => e.stopPropagation()}>
                <button
                  className="action-btn view-btn"
                  onClick={() => onSelectLead(lead)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeadList;
