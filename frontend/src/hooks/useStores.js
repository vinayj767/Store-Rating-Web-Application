import { useState, useEffect } from 'react';
import storeService from '../services/storeService';

export const useStores = (params = {}) => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        setLoading(true);
        const response = await storeService.getAll(params);
        setStores(response.stores || response);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch stores');
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, []);

  return { stores, loading, error };
};