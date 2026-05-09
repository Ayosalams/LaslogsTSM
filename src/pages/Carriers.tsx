import React from 'react';
import { ShieldCheck, UserPlus, Search } from 'lucide-react';

export const Carriers = () => {
  return (
    <div className="module-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Carrier Status & Onboarding</h1>
          <p>Check carrier compliance and status via open-source framework integration.</p>
        </div>
        <button className="btn btn-primary"><UserPlus size={16} style={{marginRight: '8px'}}/> Onboard Carrier</button>
      </div>
      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="icon-wrapper green"><ShieldCheck size={24} /></div>
          <div className="metric-info"><h3>Approved Carriers</h3><div className="metric-value-row"><span className="value">1,204</span></div></div>
        </div>
      </div>
      <div className="card">
        <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
          <div className="search-bar" style={{ display: 'flex', maxWidth: '300px', border: '1px solid var(--color-border)' }}>
            <Search size={18} className="search-icon" style={{ marginLeft: '8px' }}/>
            <input type="text" placeholder="Search by MC/DOT Number..." style={{ border: 'none', background: 'transparent', outline: 'none', padding: '8px' }} />
          </div>
          <button className="btn btn-primary">Check Status</button>
        </div>
        <table className="data-table">
          <thead><tr><th>MC Number</th><th>Carrier Name</th><th>Safety Rating</th><th>Insurance Exp</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            <tr><td>MC-123456</td><td>Swift Transport</td><td>Satisfactory</td><td>Dec 31, 2026</td><td><span className="badge badge-success">Approved</span></td><td><a href="#">Details</a></td></tr>
            <tr><td>MC-654321</td><td>Roadway Express</td><td>Conditional</td><td>May 01, 2026</td><td><span className="badge badge-pending">Action Req</span></td><td><a href="#">Update Docs</a></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};