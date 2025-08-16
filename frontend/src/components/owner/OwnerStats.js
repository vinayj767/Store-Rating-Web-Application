import React from 'react';
import { FaStore, FaStar, FaUsers } from 'react-icons/fa';

const OwnerStats = ({ stores, ratings }) => {

  const totalStores = stores.length;
  
  let totalRating = 0;
  let totalRatingsCount = 0;
  
  stores.forEach(store => {
    const storeRatings = ratings.filter(rating => rating.store_id === store.id);
    if (storeRatings.length > 0) {
      const avgStoreRating = storeRatings.reduce((sum, rating) => sum + rating.score, 0) / storeRatings.length;
      totalRating += avgStoreRating;
      totalRatingsCount++;
    }
  });
  
  const averageRating = totalRatingsCount > 0 ? (totalRating / totalRatingsCount).toFixed(1) : 0;
  
  const uniqueUsers = [...new Set(ratings.map(rating => rating.user_id))].length;

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Statistics</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center">
            <FaStore className="text-2xl text-blue-500 mb-2" />
            <span className="text-2xl font-bold text-gray-900">{totalStores}</span>
            <span className="text-sm text-gray-500">Stores</span>
          </div>
          <div className="flex flex-col items-center">
            <FaStar className="text-2xl text-yellow-500 mb-2" />
            <span className="text-2xl font-bold text-gray-900">{averageRating}</span>
            <span className="text-sm text-gray-500">Avg Rating</span>
          </div>
          <div className="flex flex-col items-center">
            <FaUsers className="text-2xl text-green-500 mb-2" />
            <span className="text-2xl font-bold text-gray-900">{uniqueUsers}</span>
            <span className="text-sm text-gray-500">Users Rated</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerStats;