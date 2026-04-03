import React, { useContext, useRef, useState } from "react";
import axios from "axios";
import { AuthContext } from "../Provider/ContextProvider";
import { toast, ToastContainer } from "react-toastify";
import api from "../Axios/AxiosApiInstance";

const BrandForm = () => {
   const { token ,   owner_userName , setOwner_username} = useContext(AuthContext);

 const fileRef = useRef(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  console.log('shop owner name : ',    owner_userName?.username);



  // handleBrandUpload UI
  const handleBrandUpload = async (e) => {
    e.preventDefault();
    const form = e.currentTarget; // reliable
    const name = form.name.value.trim();
    const contact_email = form.contact_email.value.trim();
    const contact_phone = form.contact_phone.value.trim();
    const address = form.address.value.trim();
    const file = fileRef.current?.files?.[0];

    if (!file) {
      setMessage("Please select an image file (PNG, JPG, etc.)");
      return;
    }

    // Optional: check MIME type is image/*
    if (!file.type.startsWith("image/")) {
      setMessage("Selected file is not an image.");
      return;
    }

    // Optional: enforce only PNG (if you must)
    // if (file.type !== "image/png") {
    //   setMessage("Please upload a PNG image.");
    //   return;
    // }

    // Optional: size limit
    const maxMB = 5;
    if (file.size > maxMB * 1024 * 1024) {
      setMessage(`File too large. Max ${maxMB} MB.`);
      return;
    }

    // Build FormData
    const formData = new FormData();
    formData.append("name", name);
    formData.append("contact_email", contact_email);
    formData.append("contact_phone", contact_phone);
    formData.append("address", address);
    formData.append("cover_image", file); // name must match server expected field

    console.log(formData)

    try {
      setLoading(true);
      setMessage("Uploading...");

      // DO NOT set Content-Type — let the browser/axios handle it
      const res = await api.post("/shop/create/",
        formData,
         {
          headers: {
            Authorization: `Bearer ${token}`,   // VERY IMPORTANT
          },
        },
         
        {
          onUploadProgress: (p) => {
            if (p.total) {
              const percent = Math.round((p.loaded * 100) / p.total);
              setMessage(`Uploading ${percent}%`);
            }
          },
          // no headers: { "Content-Type": "multipart/form-data" }
        }
      );

      console.log("Brand Upload success :", res.data);
      setOwner_username(res.data);
      setMessage("Upload successful!");
      form.reset();           // reset after success
      fileRef.current.value = "";

    } catch (err) {
      console.error("Upload error:", err);
      setMessage(
        err?.response?.data?.message || "Upload failed. Check console and server logs."
      );
      toast.error("Upload failed. Check console and server logs");

    } finally {
      setLoading(false);
    }
  };




  return (

    <>
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-white px-4">
  <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl">

    <ToastContainer/>

    {/* Header */}
    <div className="text-center py-8 border-b">
      <h1 className="text-4xl font-bold text-teal-600">
        Shop Upload
      </h1>
      <p className="text-gray-500 mt-2">
        Add your shop brand details
      </p>
    </div>

    {/* Form */}
    <form onSubmit={handleBrandUpload} className="p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Brand Name */}
        <div>
          <label className="label font-semibold text-gray-700">
            Brand Name
          </label>
          <input
            type="text"
            name="name"
            className="input input-bordered w-full focus:ring-2 focus:ring-teal-400"
            placeholder="Enter brand name"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="label font-semibold text-gray-700">
            Contact Email
          </label>
          <input
            type="email"
            name="contact_email"
            className="input input-bordered w-full focus:ring-2 focus:ring-teal-400"
            placeholder="example@email.com"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="label font-semibold text-gray-700">
            Phone Number
          </label>
          <input
            type="tel"
            name="contact_phone"
            className="input input-bordered w-full focus:ring-2 focus:ring-teal-400"
            placeholder="01XXXXXXXXX"
          />
        </div>

        {/* Address */}
        <div>
          <label className="label font-semibold text-gray-700">
            Address
          </label>
          <input
            type="text"
            name="address"
            className="input input-bordered w-full focus:ring-2 focus:ring-teal-400"
            placeholder="Shop address"
          />
        </div>
      </div>

      {/* Image Upload */}
      <div className="mt-6">
        <label className="label font-semibold text-gray-700">
          Upload Shop Image
        </label>
        <input
          type="file"
          name="cover_image"
          ref={fileRef}
          accept="image/*"
          required
          className="file-input file-input-bordered w-full focus:ring-2 focus:ring-teal-400"
        />
      </div>

      {/* Submit */}
      <div className="mt-8 text-center">
        <button
          type="submit"
          className="btn bg-teal-500 hover:bg-teal-600 text-white text-lg px-10 rounded-full shadow-md"
        >
          Submit 
        </button>
      </div>

      {/* Message */}
      {message && (
        <p className="text-center text-green-600 mt-4 font-medium">
          {message}
        </p>
      )}
    </form>
  </div>
</div>


      </>
  );
};

export default BrandForm;
