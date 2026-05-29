import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import api from './api';
import Login from './components/Login';
import Register from './components/Register';
import Navbar from './components/Navbar';
import Customers from './components/Customers';
import Orders from './components/Orders';
import Payments from './components/Payments';
import Reports from './components/Reports';

export default function App() {
  const [auth, setAuth] = useState(null);
  const [page, setPage] = useState('login');

  useEffect(() => {
    api.get('/auth/me')
      .then(() => setAuth(true))
      .catch(() => setAuth(false));
  }, []);

  if (auth === null) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-gray-400">Loading...</div>
  );

  if (!auth) {
    if (page === 'register') return <Register onSwitch={() => setPage('login')} />;
    return <Login onLogin={() => setAuth(true)} onSwitch={() => setPage('register')} />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900">
        <Navbar onLogout={() => setAuth(false)} />
        <Routes>
          <Route path="/" element={<Navigate to="/customers" />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
