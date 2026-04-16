import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Clock, CalendarDays, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-md mb-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl font-bold text-blue-600 flex items-center gap-2">
              <Clock className="w-6 h-6" />
              AttendanceSystem
            </Link>
            <div className="hidden md:flex space-x-4">
              <Link to="/" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md font-medium">Dashboard</Link>
              <Link to="/timesheet" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md font-medium">Timesheet</Link>
              <Link to="/apply-leave" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md font-medium">Apply Leave</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 flex items-center gap-2">
              <User className="w-5 h-5 bg-gray-200 rounded-full p-0.5" />
              {user?.username}
            </span>
            <button
              onClick={logout}
              className="flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-md font-medium transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
