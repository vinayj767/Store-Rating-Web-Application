import { useState, useEffect } from 'react';
import ratingService from '../services/ratingService';

export const useRatings = (params = {}) => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        setLoading(true);
        const response = await ratingService.getAll(params);
        setRatings(response.ratings || response);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch ratings');
      } finally {
        setLoading(false);
      }
    };

    fetchRatings();
  }, []);

  return { ratings, loading, error };
};