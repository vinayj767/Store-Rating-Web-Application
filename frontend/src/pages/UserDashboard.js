import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import StoreList from '../components/user/StoreList';
import StoreDetail from '../components/user/StoreDetail';
import { useAuth } from '../context/AuthContext';
import storeService from '../services/storeService';
import { toast } from 'react-toastify';

const UserDashboard = () => {
  return (
    <Routes>
      <Route path="/" element={<UserStoreList />} />
      <Route path="/store/:id" element={<StoreDetail />} />
    </Routes>
  );
};

const UserStoreList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await storeService.getAll({ search: searchTerm });
        setStores(response.stores);
        setLoading(false);
      } catch (error) {
        toast.error('Failed to fetch stores');
        setLoading(false);
      }
    };
    
    fetchStores();
  }, [searchTerm]);
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Store Browser</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
        >
          Logout
        </button>
      </div>
      
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search stores..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      <StoreList stores={stores} />
    </div>
  );
};

export default UserDashboard;