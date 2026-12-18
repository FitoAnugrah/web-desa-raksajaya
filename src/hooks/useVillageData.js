import { useState, useEffect } from 'react';
import { dataLoader } from '../services/dataLoader';

/**
 * Custom hook for loading village data with loading/error states
 * @param {string} filename - JSON filename to load
 * @param {object} options - Options (required flag)
 * @returns {object} { data, loading, error, refetch }
 */
export function useVillageData(filename, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await dataLoader.fetchData(filename);
      setData(result);
    } catch (err) {
      setError(err);
      if (options.required) {
        console.error('Required data failed to load:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Cleanup
    return () => {
      setData(null);
      setError(null);
    };
  }, [filename]);

  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
}
