import { NavLink } from 'react-router-dom';
import api from '../api';

export default function Navbar({ onLogout }) {
  const handleLogout = async () => {
    await api.post('/auth/logout');
    onLogout();
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${
      isActive ? 'bg-green-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`;

  return (
    <nav className="bg-gray-900 border-b border-gray-700 shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <span className="text-green-400 font-bold text-lg">DAB Enterprise COMS</span>
        <div className="flex items-center gap-1 flex-wrap">
          <NavLink to="/customers" className={linkClass}>Customers</NavLink>
          <NavLink to="/orders" className={linkClass}>Orders</NavLink>
          <NavLink to="/payments" className={linkClass}>Payments</NavLink>
          <NavLink to="/reports" className={linkClass}>Reports</NavLink>
          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-red-700 hover:text-white transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
