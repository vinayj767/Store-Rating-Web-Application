import React, { useState, useEffect } from 'react';
import { FaStar, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import ratingService from '../../services/ratingService';

const StoreCard = ({ store }) => {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState([]);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const storeRatings = await ratingService.getByStore(store.id);
        setRatings(storeRatings);
        
        // Calculate average rating
        if (storeRatings.length > 0) {
          const sum = storeRatings.reduce((acc, rating) => acc + rating.rating_value, 0);
          setAverageRating((sum / storeRatings.length).toFixed(1));
        } else {
          setAverageRating(0);
        }
      } catch (error) {
        console.error('Failed to fetch ratings for store:', store.id);
      }
    };

    fetchRatings();
  }, [store.id]);

  const handleViewStore = () => {
    navigate(`/user/store/${store.id}`);
  };

  const renderStars = (rating) => {
    const stars = [];
    const roundedRating = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={i <= roundedRating ? 'text-yellow-500' : 'text-gray-300'}
          size={16}
        />
      );
    }
    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-900 flex-1 mr-3">{store.name}</h3>
          <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg">
            <div className="flex mr-1">
              {renderStars(averageRating)}
            </div>
            <span className="text-sm font-medium text-gray-900">
              {averageRating > 0 ? averageRating : 'No ratings'}
            </span>
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          {store.address && (
            <div className="flex items-center text-gray-600 text-sm">
              <FaMapMarkerAlt className="mr-2 text-gray-400" size={12} />
              <span>{store.address}</span>
            </div>
          )}
          <div className="flex items-center text-gray-600 text-sm">
            <FaEnvelope className="mr-2 text-gray-400" size={12} />
            <span>{store.email}</span>
          </div>
          {store.owner && (
            <p className="text-sm text-gray-500">Owner: {store.owner.name}</p>
          )}
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {ratings.length} rating{ratings.length !== 1 ? 's' : ''}
          </span>
          <button
            onClick={handleViewStore}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm transition-colors duration-200"
          >
            View & Rate
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoreCard;