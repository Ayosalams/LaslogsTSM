import React from 'react';
import { DollarSign, FileText, CreditCard } from 'lucide-react';

export const Accounting = () => {
  return (
    <div className="module-container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Accounting & Payments</h1>
          <p>Track customer payments and carrier payables.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-outline"><FileText size={16} style={{marginRight: '8px'}}/> Create Invoice</button>
          <button className="btn btn-primary"><CreditCard size={16} style={{marginRight: '8px'}}/> Process Payment</button>
        </div>
      </div>
      <div className="card">
        <div className="card-header"><h2>Recent Transactions</h2></div>
        <table className="data-table">
          <thead><tr><th>Invoice #</th><th>Customer / Carrier</th><th>Type</th><th>Amount</th><th>Due Date</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>INV-1042</td><td>Acme Corp</td><td>Receivable</td><td>$2,450.00</td><td>May 20, 2026</td><td><span className="badge badge-success">Paid</span></td></tr>
            <tr><td>PAY-883</td><td>Swift Transport</td><td>Payable</td><td>$1,800.00</td><td>May 15, 2026</td><td><span className="badge badge-pending">Processing</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};