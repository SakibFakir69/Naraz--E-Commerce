import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { AuthContext } from "../Provider/ContextProvider";
import api from "../Axios/AxiosApiInstance";

const SingleProductDetails = () => {

  const {
    token,
    addToCart,
    setAddToCart,
    setCountCart,
  } = useContext(AuthContext);

  const [singleProduct, setSingleProduct] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  /* ===============================
     FETCH SINGLE PRODUCT
  =============================== */
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`
        );
        setSingleProduct(res.data);
      } catch (error) {
        console.error(error.message);
        toast.error("Failed to load product");
      }
    };

    fetchProduct();
  }, [id]);

  /* ===============================
     CHECK PRODUCT IN CART
  =============================== */
const isProductInCart = (productId) => {
  return addToCart?.items?.some(
    (item) => item.product_id === productId
  );
};


  /* handle add to card  */
  const handleAddCart = async (productId) => {

    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    if (singleProduct?.stock === 0) {
      toast.error("Product is out of stock");
      return;
    }

    if (isProductInCart(productId)) {
      toast.warning("Product already in cart");
      return;
    }

    const payload = {
      product_id: productId,
      quantity: 1,
    };

    try {
      const res = await api.post("/cart/items/add/",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Add cart item to state
      setAddToCart((prev) => ({
  ...prev,
  items: [...(prev?.items || []), res.data],
}));

      setCountCart((addToCart?.items?.length || 0) + 1);


      toast.success("Added to cart successfully");

    } catch (error) {
      console.error(error.response?.data || error.message);
      toast.error("Add to cart failed");
    }
  };

  if (!singleProduct) {
    return (
      <div className="text-center text-xl font-semibold mt-20">
        Loading...
      </div>
    );
  }

  /* ===============================
     UI
  =============================== */
  return (
    <>
      <h1 className="text-3xl font-bold text-center text-teal-600 mb-6">
        Product Details
      </h1>

      <ToastContainer/>

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* IMAGE */}
          <div className="bg-gray-50 flex items-center justify-center p-6">
            <img
              src={singleProduct.image}
              alt={singleProduct.title}
              className="w-full max-h-[400px] object-contain rounded-xl"
            />
          </div>

          {/* DETAILS */}
          <div className="p-6 space-y-4">

            <h2 className="text-2xl font-bold text-gray-800">
              {singleProduct.title}
            </h2>

            <div className="text-sm text-gray-500 space-y-1">
              <p>
                <span className="font-medium">Category:</span>{" "}
                {singleProduct.category_name}
              </p>
              <p>
                <span className="font-medium">Shop:</span>{" "}
                {singleProduct.shop_name}
              </p>
            </div>

            {/* PRICE */}
            <div className="flex items-center gap-4 mt-4">
              <span className="text-3xl font-bold text-teal-600">
                ৳{singleProduct.final_price}
              </span>

              {singleProduct.discount_percentage > 0 && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    ৳{singleProduct.price}
                  </span>
                  <span className="badge badge-error text-white">
                    {singleProduct.discount_percentage}% OFF
                  </span>
                </>
              )}
            </div>

            {/* STOCK */}
            <div>
              {singleProduct.stock > 0 ? (
                <span className="badge badge-success">In Stock</span>
              ) : (
                <span className="badge badge-error">Out of Stock</span>
              )}
            </div>

            <div className="py-2 border-b"></div>

            {/* ACTION */}
            <button
              disabled={singleProduct.stock === 0}
              onClick={() => handleAddCart(singleProduct.id)}
              className="btn bg-teal-500 hover:bg-teal-600 text-white disabled:opacity-50 hover:scale-105"
            >
              Add to Cart
            </button>

          </div>
        </div>
      </div>
    </>
  );
};

export default SingleProductDetails;
