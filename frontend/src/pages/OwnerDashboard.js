import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RatingList from '../components/owner/RatingList';
import OwnerStats from '../components/owner/OwnerStats';
import { useAuth } from '../context/AuthContext';
import storeService from '../services/storeService';
import ratingService from '../services/ratingService';
import { toast } from 'react-toastify';

const OwnerDashboard = () => {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch stores owned by this user
        const storesResponse = await storeService.getAll();
        const ownerStores = storesResponse.stores.filter(store => 
          store.owner_id === user.id
        );
        setStores(ownerStores);
        
        // Fetch ratings for owner's stores
        if (ownerStores.length > 0) {
          const ratingsData = await Promise.all(
            ownerStores.map(store => ratingService.getByStore(store.id))
          );
          setRatings(ratingsData.flat());
        }
        
        setLoading(false);
      } catch (error) {
        toast.error('Failed to fetch data');
        setLoading(false);
      }
    };
    
    fetchData();
  }, [user]);
  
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
        <h1 className="text-3xl font-bold text-gray-900">Owner Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
        >
          Logout
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Store Ratings</h2>
          <RatingList ratings={ratings} />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4">Store Statistics</h2>
          <OwnerStats stores={stores} ratings={ratings} />
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;