import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/ContextProvider";
import { toast, ToastContainer } from "react-toastify";
import Banner from "../Components/Banner";
import api from "../Axios/AxiosApiInstance";

const Home = () => {
  const { token, setCountCart, addToCart, setAddToCart } =
    useContext(AuthContext);
  //  console.log(countCart);
  console.log(addToCart);

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);



  const [selectedCategory, setSelectedCategory] = useState("All");
  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  /* 
     FETCH CATEGORIES
  */
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/products/categories/"
        );
        setCategories(res.data.results || res.data);
      } catch (err) {
        console.error("Category fetch error", err);
      }
    };
    fetchCategories();
  }, []);

  /*
     FETCH PRODUCTS (10 PER PAGE)
   */


useEffect(() => {
  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = `/products/?page=${page}`;

      if (selectedCategory !== "All") {
        url = `/products/categories/${selectedCategory}/?page=${page}`;
      }

      const res = await api.get(url);

      const data = res.data;

      // ✅ FORCE array
      setProducts(Array.isArray(data.results) ? data.results : Array.isArray(data) ? data : []);
      setTotalPages(data.total_pages || 1);

    } catch (err) {
      console.error("Product fetch error", err);
      setProducts([]); // fallback
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, [selectedCategory, page]);




  /* 
     RESET PAGE ON CATEGORY CHANGE
   */
  useEffect(() => {
    setPage(1);
  }, [selectedCategory]);

  /* 
     CHECK IF PRODUCT ALREADY IN CART
   */
  const isProductInCart = (productId) => {
    return addToCart?.items?.some((item) => item.product_id === productId);
  };

  /* 
     ADD TO CART only once
  */
  const handleAddCart = async (id) => {
    //  prevent duplicate
    if (isProductInCart(id)) {
      toast.warning("Product already in cart");
      return;
    }

    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    const payload = {
      product_id: id,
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

      //  keep same structure

      setAddToCart((prev) => ({
        ...prev,
        items: Array.isArray(prev?.items)
          ? [...prev.items, res.data]
          : [res.data],
      }));

      setCountCart((prev) => prev + 1);

      toast.success("Added to cart");
    } catch (err) {
      console.error(err);
      toast.error("Product already in cart");
    }
  };

  if (loading) {
    return (
      <div className="text-center text-2xl">
        <span className="loading loading-spinner text-primary size-10"></span>
      
      </div>
    );
  }




  return (

    <>

    <Banner/>


    <div className="max-w-7xl mx-auto px-4 mt-11 py-6">
      <h1 className="text-center text-4xl font-extrabold text-teal-600 mb-10">
        🛍 Our Products
      </h1>

      <ToastContainer />

      {/* 
          category filter here
       */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        <button
          onClick={() => setSelectedCategory("All")}
          className={`px-6 py-2 rounded-full font-semibold transition
            ${
              selectedCategory === "All"
                ? "bg-teal-600 text-white shadow-lg"
                : "bg-gray-100 text-gray-700 hover:bg-teal-100"
            }`}
        >
          All
        </button>

        {categories?.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-6 py-2 rounded-full font-semibold transition
              ${
                selectedCategory === cat.id
                  ? "bg-teal-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-teal-100"
              }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/*
         product card here
     */}
      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products found.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products?.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover transform group-hover:scale-110 transition duration-500"
                  />
                </Link>

                {/* Stock Badge */}
                <span
                  className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full
            ${
              item.stock > 0
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
                >
                  {item.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>

                {/* Hover Overlay */}
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                {/* Title */}
                <h2 className="font-bold text-lg text-gray-800 line-clamp-2">
                  {item.title}
                </h2>

                {/* Category */}
                <p className="text-sm text-gray-500">
                  Category:{" "}
                  <span className="font-medium">{item.category_name}</span>
                </p>

                {/* Shop Name */}
                <p className="text-xs text-gray-400 line-clamp-1">
                  Sold by: {item.shop_name}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <span className="text-xl font-extrabold text-teal-600">
                      ৳ {item.final_price}
                    </span>

                    {item.discount_percentage > 0 && (
                      <span className="ml-2 text-sm text-gray-400 line-through">
                        ৳ {item.price}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleAddCart(item?.id)}
                    className="btn hover:bg-gray-300 hover:scale-105 hover:text-black bg-teal-700 text-white btn-teal-500"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/*  pagination*/}

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-14">
          {/* preview button */}
          <button
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page === 1}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200
        ${
          page === 1
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-teal-600 text-white shadow-lg hover:scale-105"
        }`}
          >
            ← Prev
          </button>

          {/* page info */}
          <span className="text-sm font-semibold text-gray-600">
            Page <span className="text-teal-600">{page}</span> of {totalPages}
          </span>

          {/* next button*/}
          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPages}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200
        ${
          page === totalPages
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-teal-600 text-white shadow-lg hover:scale-105"
        }`}
          >
            Next →
          </button>
        </div>
      )}
    </div>


    </>
  );
};

export default Home;
