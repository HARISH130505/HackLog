import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Users, Briefcase, Trophy } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg border-b-2 border-red-100 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-red-600" />
            <span className="text-2xl font-bold text-gray-900">HackLog</span>
          </Link>

          <div className="hidden md:flex items-center space-x-2 lg:space-x-8">
            <Link
              to="/dashboard"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover-lift ${
                isActive('/dashboard')
                  ? 'bg-red-100 text-red-700'
                  : 'text-gray-600 hover:text-red-600 hover:bg-red-50 hover:scale-105'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/organizer"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover-lift ${
                isActive('/organizer')
                  ? 'bg-red-100 text-red-700'
                  : 'text-gray-600 hover:text-red-600 hover:bg-red-50 hover:scale-105'
              }`}
            >
              <Trophy className="h-4 w-4" />
              <span>Organizer</span>
            </Link>
            <Link
              to="/recruiter"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover-lift ${
                isActive('/recruiter')
                  ? 'bg-red-100 text-red-700'
                  : 'text-gray-600 hover:text-red-600 hover:bg-red-50 hover:scale-105'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              <span>Recruiter</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover-lift hover-glow transform hover:scale-105">
              Connect Wallet
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;