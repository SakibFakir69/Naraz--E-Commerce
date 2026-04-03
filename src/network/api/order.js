// hooks/useFetchProducts.js
import { useState, useEffect } from "react";
import api from "../../Axios/AxiosApiInstance";
import axios from "axios";


const useFetchProducts = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get("https://api.escuelajs.co/api/v1/products");
        setData(response.data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err.message || "Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); 

  return { data, loading, error };
};

export default useFetchProducts;