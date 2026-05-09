import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { Loads } from './pages/Loads';
import { Carriers } from './pages/Carriers';
import { Accounting } from './pages/Accounting';

const Settings = () => <div><h2>Settings</h2><p>Update custom logo and preferences.</p></div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="loads" element={<Loads />} />
          <Route path="carriers" element={<Carriers />} />
          <Route path="accounting" element={<Accounting />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;