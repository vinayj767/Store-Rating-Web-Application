import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex space-x-8">
            {user && user.role === 'admin' && (
              <Link to="/admin" className="text-gray-700 hover:text-primary-600">
                Admin Dashboard
              </Link>
            )}
            {user && user.role === 'user' && (
              <Link to="/user" className="text-gray-700 hover:text-primary-600">
                User Dashboard
              </Link>
            )}
            {user && user.role === 'store_owner' && (
              <Link to="/owner" className="text-gray-700 hover:text-primary-600">
                Owner Dashboard
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;