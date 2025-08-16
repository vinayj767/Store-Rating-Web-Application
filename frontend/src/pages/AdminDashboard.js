import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatsCard from '../components/admin/StatsCard';
import UserTable from '../components/admin/UserTable';
import StoreTable from '../components/admin/StoreTable';
import { useAuth } from '../context/AuthContext';
import userService from '../services/userService';
import storeService from '../services/storeService';
import ratingService from '../services/ratingService';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0
  });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch stats
        const [usersResponse, storesResponse, ratingsResponse] = await Promise.all([
          userService.getAll({ page: 1, limit: 1 }),
          storeService.getAll({ page: 1, limit: 1 }),
          ratingService.getAll({ page: 1, limit: 1 })
        ]);
        
        setStats({
          totalUsers: usersResponse.pagination.total,
          totalStores: storesResponse.pagination.total,
          totalRatings: ratingsResponse.pagination.total
        });
        
        // Fetch users and stores for tables
        const [usersData, storesData] = await Promise.all([
          userService.getAll({ page: 1, limit: 10 }),
          storeService.getAll({ page: 1, limit: 10 })
        ]);
        
        setUsers(usersData.users);
        setStores(storesData.stores);
        setLoading(false);
      } catch (error) {
        toast.error('Failed to fetch data');
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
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
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
        >
          Logout
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard title="Total Users" value={stats.totalUsers} icon="users" />
        <StatsCard title="Total Stores" value={stats.totalStores} icon="store" />
        <StatsCard title="Total Ratings" value={stats.totalRatings} icon="star" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Manage Users</h2>
          <UserTable users={users} />
        </div>
        
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Manage Stores</h2>
          <StoreTable stores={stores} />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;