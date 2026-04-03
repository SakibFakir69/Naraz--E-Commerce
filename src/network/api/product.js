
import { useState, useEffect } from 'react';
import api from '../../Axios/AxiosApiInstance';

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await api.get('/products/');

        
        const productData = res.data.results || res.data || [];

        setProducts(productData);
        console.log('Products loaded:', productData);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.response?.data?.detail || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); // runs once on mount

  return { products, loading, error };
};

export default useProducts;