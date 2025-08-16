import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaArrowLeft } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import storeService from '../../services/storeService';
import ratingService from '../../services/ratingService';
import RatingForm from './RatingForm';
import { toast } from 'react-toastify';

const StoreDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [userRating, setUserRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showRatingForm, setShowRatingForm] = useState(false);

  useEffect(() => {
    const fetchStoreData = async () => {
      try {
        // Fetch store details
        const storeResponse = await storeService.getById(id);
        setStore(storeResponse);

        // Fetch store ratings
        const ratingsResponse = await ratingService.getByStore(id);
        setRatings(ratingsResponse);

        // Check if user has already rated this store
        const existingRating = ratingsResponse.find(rating => rating.user_id === user.id);
        setUserRating(existingRating);

        setLoading(false);
      } catch (error) {
        toast.error('Failed to fetch store details');
        setLoading(false);
      }
    };

    if (id) {
      fetchStoreData();
    }
  }, [id, user.id]);

  const handleRatingSubmit = async (ratingValue) => {
    try {
      await ratingService.create(id, { rating_value: ratingValue });
      toast.success('Rating submitted successfully!');
      setShowRatingForm(false);
      
      // Refresh ratings
      const ratingsResponse = await ratingService.getByStore(id);
      setRatings(ratingsResponse);
      
      // Update user rating
      const existingRating = ratingsResponse.find(rating => rating.user_id === user.id);
      setUserRating(existingRating);
    } catch (error) {
      toast.error('Failed to submit rating');
    }
  };

  const calculateAverageRating = () => {
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, rating) => acc + rating.rating_value, 0);
    return (sum / ratings.length).toFixed(1);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={i <= rating ? 'text-yellow-500' : 'text-gray-300'}
        />
      );
    }
    return stars;
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!store) {
    return <div className="text-center">Store not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back button */}
      <button
        onClick={() => navigate('/user')}
        className="mb-6 flex items-center text-blue-600 hover:text-blue-800"
      >
        <FaArrowLeft className="mr-2" />
        Back to Stores
      </button>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Store Header */}
        <div className="p-6 border-b">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{store.name}</h1>
              <p className="text-gray-600 mt-2">{store.address}</p>
              <p className="text-gray-600">Email: {store.email}</p>
              {store.owner && (
                <p className="text-gray-600">Owner: {store.owner.name}</p>
              )}
            </div>
            <div className="text-right">
              <div className="flex items-center mb-2">
                <div className="flex mr-2">
                  {renderStars(Math.round(calculateAverageRating()))}
                </div>
                <span className="text-xl font-bold">{calculateAverageRating()}</span>
              </div>
              <p className="text-gray-600">{ratings.length} rating{ratings.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
        </div>

        {/* Rating Section */}
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Your Rating</h2>
            {!showRatingForm && (
              <button
                onClick={() => setShowRatingForm(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {userRating ? 'Update Rating' : 'Rate This Store'}
              </button>
            )}
          </div>

          {userRating && !showRatingForm && (
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <div className="flex items-center">
                <span className="mr-2">Your rating:</span>
                <div className="flex mr-2">
                  {renderStars(userRating.rating_value)}
                </div>
                <span className="font-semibold">({userRating.rating_value}/5)</span>
              </div>
            </div>
          )}

          {showRatingForm && (
            <div className="mb-6">
              <RatingForm
                initialRating={userRating?.rating_value || 0}
                onSubmit={handleRatingSubmit}
                onCancel={() => setShowRatingForm(false)}
              />
            </div>
          )}

          {/* All Ratings */}
          <div>
            <h3 className="text-lg font-semibold mb-4">All Ratings ({ratings.length})</h3>
            {ratings.length === 0 ? (
              <p className="text-gray-600">No ratings yet. Be the first to rate this store!</p>
            ) : (
              <div className="space-y-4">
                {ratings.map((rating) => (
                  <div key={rating.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="font-medium mr-3">
                          {rating.user?.name || 'Anonymous'}
                        </span>
                        <div className="flex mr-2">
                          {renderStars(rating.rating_value)}
                        </div>
                        <span className="text-gray-600">({rating.rating_value}/5)</span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(rating.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreDetail;
