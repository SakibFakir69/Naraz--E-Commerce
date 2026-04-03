
import { useState, useEffect } from 'react';
import api from '../../Axios/AxiosApiInstance';

const useShops = () => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchShops = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await api.get('/shop/'); 
        const shopData = res.data.results || res.data || [];

        setShops(shopData);
      } catch (err) {
        console.error('Error fetching shops:', err);
        setError(err.response?.data?.detail || 'Failed to load shops');
      } finally {
        setLoading(false);
      }
    };

    fetchShops();
  }, []); 

  return { shops, loading, error };
};

export default useShops;