import React from 'react';
import { Search, Filter, Plus } from 'lucide-react';

export const Loads = () => {
  return (
    <div className="module-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Loads Management</h1>
          <p>View, dispatch, and track your active freight.</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} style={{marginRight: '8px'}}/> New Load</button>
      </div>
      <div className="card" style={{ marginBottom: 'var(--space-lg)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
          <div className="search-bar" style={{ display: 'flex', maxWidth: '300px' }}>
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search by ID, Origin, Dest..." style={{ border: 'none', background: 'transparent', outline: 'none' }} />
          </div>
          <button className="btn btn-outline"><Filter size={16} style={{marginRight: '8px'}}/> Filter</button>
        </div>
        <table className="data-table">
          <thead><tr><th>Load ID</th><th>Customer</th><th>Origin</th><th>Destination</th><th>Pickup Date</th><th>Carrier</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            <tr><td>#LD-4920</td><td>Acme Corp</td><td>Chicago, IL</td><td>Dallas, TX</td><td>May 10, 2026</td><td>Swift Transport</td><td><span className="badge badge-success">Dispatched</span></td><td><a href="#">View</a></td></tr>
            <tr><td>#LD-4919</td><td>Globex Inc</td><td>Atlanta, GA</td><td>Miami, FL</td><td>May 12, 2026</td><td>Pending</td><td><span className="badge badge-pending">Available</span></td><td><a href="#">Assign</a></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};