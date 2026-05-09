import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Truck, Users, DollarSign, LayoutDashboard, Settings, Bell, Search, Menu, X } from 'lucide-react';
import { AIChatWidget } from '../components/AIChatWidget';
import './DashboardLayout.css';

export const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Loads', path: '/loads', icon: Truck },
    { name: 'Carriers', path: '/carriers', icon: Users },
    { name: 'Accounting', path: '/accounting', icon: DollarSign },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="layout-container">
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo-placeholder"><h2>LasLogTSM</h2></div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
        </div>
        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (location.pathname.startsWith(item.path) && item.path !== '/');
            return (
              <Link key={item.name} to={item.path} className={`nav-item ${isActive ? 'active' : ''}`}>
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}><Menu size={24} /></button>
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Search loads, carriers, or invoices..." />
            </div>
          </div>
          <div className="topbar-right">
            <button className="icon-btn"><Bell size={20} /><span className="badge-indicator"></span></button>
            <div className="user-profile">
              <div className="avatar">AD</div>
              <div className="user-info">
                <span className="user-name">Admin User</span>
                <span className="user-role">Dispatcher</span>
              </div>
            </div>
          </div>
        </header>
        <div className="page-content"><Outlet /></div>
        <AIChatWidget />
      </main>
    </div>
  );
};