import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  HomeIcon, 
  CubeIcon, 
  TagIcon,
  ArrowRightOnRectangleIcon,
  UserCircleIcon 
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex space-x-8">
            <Link
              to="/"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors"
            >
              <HomeIcon className="h-5 w-5 mr-2" />
              Dashboard
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors"
            >
              <CubeIcon className="h-5 w-5 mr-2" />
              Products
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors"
            >
              <TagIcon className="h-5 w-5 mr-2" />
              Categories
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <UserCircleIcon className="h-5 w-5 text-gray-500" />
              <span className="text-sm text-gray-700">
                {user?.name} ({user?.role})
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;