
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import api from '../Axios/AxiosApiInstance';

const SingleShopDetails = () => {
    const {id} = useParams();
    const [loading, setLoading] = useState(true);
    
    const [ singleShop, setSingleShop] = useState('');

    
    
    // fetch single shop details 
  useEffect(() => {

  const fetchData = async () => {

    try {
      setLoading(true);

      const res = await api.get(`/shop/${id}`
      );

      console.log(res.data);
      setSingleShop(res.data);

    } catch (err) {
      console.error("Fetch shop error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (id) {
    fetchData();
  }
}, [id]);



// loading
  if (loading) {
    return (
      <div className="text-center text-2xl">
      <span className="loading loading-spinner text-primary"></span>
<span className="loading loading-spinner text-secondary"></span>
<span className="loading loading-spinner text-accent"></span>
<span className="loading loading-spinner text-neutral"></span>
<span className="loading loading-spinner text-info"></span>
<span className="loading loading-spinner text-success"></span>
      </div>
    );
  }
 



return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
    <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">

      {/* Header / Cover */}
      <div className="relative h-40 bg-gradient-to-r from-teal-500 to-cyan-500 flex items-center justify-center">

        {singleShop?.cover_image ? (
          <img
            src={singleShop.cover_image}
            alt="Shop Cover"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <h2 className="text-4xl font-bold text-white">
            {singleShop?.name?.charAt(0)}
          </h2>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 text-center">

        {/* Logo */}
        <div className="-mt-16 mb-4 flex justify-center">
          <div className="w-28 h-28 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
            {singleShop?.logo ? (
              <img
                src={singleShop.logo}
                alt="Shop Logo"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl font-bold text-teal-500">
                {singleShop?.name?.charAt(0)}
              </span>
            )}
          </div>
        </div>

        {/* Name */}
        <h1 className="text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
          {singleShop?.name}
          {singleShop?.is_verified && (
            <span className="text-xs bg-teal-100 text-teal-600 px-2 py-1 rounded-full">
              ✔ Verified
            </span>
          )}
        </h1>

        {/* Tagline */}
        <p className="text-gray-500 text-sm mt-1">
          {singleShop?.tagline}
        </p>

        {/* Status */}
        <div className="mt-3 flex justify-between">
          <span
            className={`px-4 py-1 rounded-full text-sm font-medium capitalize
              ${
                singleShop?.status === "active"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }`}
          >
            {singleShop?.status}
          </span>


       <Link to={`/dashboard/ProductCreate`}>    <button className='btn bg-teal-700 text-white'>Product Upload</button></Link>
        </div>

        {/* Divider */}
        <div className="border-t my-5"></div>

        {/* Contact Info */}
        <div className="text-left space-y-2 text-sm text-gray-600">
          <p>
            <span className="font-semibold">📧 Email:</span>{" "}
            {singleShop?.contact_email}
          </p>
          <p>
            <span className="font-semibold">📞 Phone:</span>{" "}
            {singleShop?.contact_phone}
          </p>
          <p>
            <span className="font-semibold">📍 Address:</span>{" "}
            {singleShop?.address}
          </p>
        </div>

        {/* Description */}
        <div className="mt-4 text-left">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">
            About Shop
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-5">
            {singleShop?.description}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 text-xs text-gray-400">
          Created at:{" "}
          {new Date(singleShop?.created_at).toLocaleDateString()}
        </div>
      </div>
    </div>
  </div>
);

};

export default SingleShopDetails;

