import axios from "axios";
import { createContext, useEffect, useState } from "react";
import api from "../Axios/AxiosApiInstance";

export const AuthContext = createContext();

const ContextProvider = ({ children }) => {
  
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [getProfile, setProfile] = useState(null);
  const [owner_userName, setOwner_username] = useState("");
  const [updateProfile, setUpdateProfile] = useState(null);
  const [countCart, setCountCart] = useState(0);

  const [addToCart, setAddToCart] = useState({
    id: null,
    items: [],
    total_amount: 0,
  });

  const mapAddToCard = addToCart?.items || [];
  const CountOfCart = mapAddToCard?.length;

  //  const mapAddToCard = addToCart?.flatMap((cart) => cart?.items || []);
  //     const CountOfCart =  mapAddToCard?.length;

  // when login user login then get login user her

  useEffect(() => {
    if (!token) return;

    const fetchCart = async () => {
      try {
        const res = await api.get("/cart/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setAddToCart(res.data);
        setCountCart(res.data.items.length);
      } catch (err) {
        console.error("Cart fetch failed", err);
      }
    };

    fetchCart();
  }, [token]);

  const userInfo = {
    token,
    setToken,
    loading,
    setLoading,
    loginUser,
    setLoginUser,
    owner_userName,
    setOwner_username,
    updateProfile,
    setUpdateProfile,
    getProfile,
    setProfile,
    countCart,
    setCountCart,
    addToCart,
    setAddToCart,
    mapAddToCard,

    CountOfCart,
  };

  return (
    <AuthContext.Provider value={userInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default ContextProvider;
