import React from 'react';
import { TrendingUp, Truck, Users, DollarSign, Activity } from 'lucide-react';
import './Dashboard.css';

export const Dashboard = () => {
  const metrics = [
    { title: 'Total Revenue', value: '$124,500', icon: DollarSign, trend: '+12%', color: 'blue' },
    { title: 'Active Loads', value: '42', icon: Truck, trend: '+5%', color: 'green' },
    { title: 'New Carriers', value: '18', icon: Users, trend: '-2%', color: 'orange' },
    { title: 'Margin', value: '14.5%', icon: Activity, trend: '+1.2%', color: 'purple' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Overview</h1>
        <p>Welcome back! Here is your daily operations summary.</p>
      </div>
      <div className="metrics-grid">
        {metrics.map((metric, i) => {
          const Icon = metric.icon;
          const isPositive = metric.trend.startsWith('+');
          return (
            <div key={i} className="card metric-card">
              <div className={`icon-wrapper ${metric.color}`}><Icon size={24} /></div>
              <div className="metric-info">
                <h3>{metric.title}</h3>
                <div className="metric-value-row">
                  <span className="value">{metric.value}</span>
                  <span className={`trend ${isPositive ? 'positive' : 'negative'}`}>
                    {isPositive ? <TrendingUp size={14} /> : <TrendingUp size={14} style={{transform: 'scaleY(-1)'}}/>}
                    {metric.trend}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="dashboard-content">
        <div className="card recent-loads">
          <div className="card-header">
            <h2>Recent Active Loads</h2>
            <button className="btn btn-primary">New Load</button>
          </div>
          <table className="data-table">
            <thead><tr><th>Load ID</th><th>Origin</th><th>Destination</th><th>Carrier</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>#LD-4920</td><td>Chicago, IL</td><td>Dallas, TX</td><td>Swift Transport</td><td><span className="badge badge-success">In Transit</span></td></tr>
              <tr><td>#LD-4919</td><td>Atlanta, GA</td><td>Miami, FL</td><td>Roadway Express</td><td><span className="badge badge-pending">Pending</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};