import React, { useState } from 'react';
import axios from 'axios';
import './LeadDetail.css';

function LeadDetail({ lead, isNew = false, onUpdate, onBack }) {
  const [formData, setFormData] = useState(
    lead || {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      source: 'website',
      status: 'new',
    }
  );
  const [noteText, setNoteText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      if (isNew) {
        await axios.post('/api/leads', formData);
        setSuccess('Lead created successfully!');
        setTimeout(() => {
          setFormData({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            company: '',
            source: 'website',
            status: 'new',
          });
          onUpdate();
        }, 1500);
      } else {
        await axios.put(`/api/leads/${lead._id}`, formData, { headers });
        setSuccess('Lead updated successfully!');
        setTimeout(() => onUpdate(), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save lead');
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async () => {
    if (!noteText.trim()) return;

    try {
      setLoading(true);
      setError('');

      await axios.post(`/api/leads/${lead._id}/notes`, { text: noteText }, { headers });
      setNoteText('');
      onUpdate();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add note');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        setLoading(true);
        await axios.delete(`/api/leads/${lead._id}`, { headers });
        setSuccess('Lead deleted successfully!');
        setTimeout(() => onUpdate(), 1500);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete lead');
        setLoading(false);
      }
    }
  };

  return (
    <div className="lead-detail">
      <div className="lead-detail-header">
        <h2>{isNew ? 'New Lead' : `${formData.firstName} ${formData.lastName}`}</h2>
        {onBack && <button className="back-btn" onClick={onBack}>← Back</button>}
      </div>

      {error && <div className="message error">{error}</div>}
      {success && <div className="message success">{success}</div>}

      <div className="lead-detail-content">
        <div className="form-section">
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!isNew}
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Company</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Source</label>
              <select name="source" value={formData.source} onChange={handleChange}>
                <option value="website">Website</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="referral">Referral</option>
                <option value="social">Social Media</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="converted">Converted</option>
                <option value="lost">Lost</option>
              </select>
            </div>
          </div>

          <div className="button-group">
            <button
              className="primary"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Lead'}
            </button>
            {!isNew && (
              <button
                className="danger"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Delete Lead'}
              </button>
            )}
          </div>
        </div>

        {!isNew && (
          <div className="notes-section">
            <h3>Follow-up Notes</h3>

            <div className="add-note">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add a follow-up note..."
                rows="3"
              />
              <button
                className="primary"
                onClick={handleAddNote}
                disabled={loading || !noteText.trim()}
              >
                {loading ? 'Adding...' : 'Add Note'}
              </button>
            </div>

            <div className="notes-list">
              {formData.notes && formData.notes.length > 0 ? (
                formData.notes.map((note, index) => (
                  <div key={index} className="note-item">
                    <p className="note-text">{note.text}</p>
                    <p className="note-date">
                      {new Date(note.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="no-notes">No notes yet</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LeadDetail;
