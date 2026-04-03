import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../Provider/ContextProvider";
import { Link } from "react-router";
import api from "../Axios/AxiosApiInstance";

const Profile = () => {

  const { token, loginUser,updateProfile, setUpdateProfile } = useContext(AuthContext);
  const LoginUserInfo = loginUser?.user; // from your AuthContext

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [profile, setProfile] = useState({
    username: "",
    // email: "",
    profile_picture: null,
    first_name : "",
    last_name : "",
    address : "",
    phone_number : "",
  });

  const [imagePreview, setImagePreview] = useState("");

  // Replace with your actual API base (example used from your code)
  // const API_BASE = "https://hypnoidal-raeann-shaggily.ngrok-free.dev";

  // 1) Fetch profile when component mounts or when LoginUserInfo changes
  useEffect(() => {
    const userId = LoginUserInfo?.id || LoginUserInfo?._id; // try both keys
    if (!userId) return;
    console.log('user id  :', userId)

    const fetchProfile = async () => {
      setLoading(true);
      setError("");
      try {


      const res = await api.get(`/account/${userId}/`,
//          {
//   headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
//   withCredentials: false, // use true only for cookie/session auth
// }

);



        // Adapt depending on your API shape
        const data = res.data;
        console.log('get profile : ', res.data)

        setProfile({
          username: data.username || "",
          first_name: data.first_name || "",
          last_name : data.last_name || "",
          address : data.address || "",
          phone_number : data.phone_number || "",

          profile_picture: data.profile_picture || null,
        });
        setImagePreview(data.profile_picture || "");
      } catch (err) {
        console.error("Fetch profile error:", err);
        setError("Failed to load profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [LoginUserInfo, token]);



  
  return (
    <>

   <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl max-w-md w-full p-6">
        {/* Profile Image */}
        <div className="flex justify-center -mt-16">
          <img
            src={imagePreview || profile.profile_picture || "/default-avatar.png"}
            alt="avatar"
            className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-md"
          />
        </div>

        {/* Name & Username */}
        <div className="text-center mt-4">
          <h2 className="text-2xl font-bold text-gray-800">
            {profile.first_name} {profile.last_name}
          </h2>
          <p className="text-gray-500 mt-1">@{profile.username || "username"}</p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-4"></div>

        {/* Profile Details */}
        <div className="text-gray-700 space-y-2">
          <div className="flex justify-between">
            <span className="font-medium">Address:</span>
            <span>{profile.address || "Not Provided"}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Phone:</span>
            <span>{profile.phone_number || "Not Provided"}</span>
          </div>
        </div>

        {/* Optional Action Buttons */}
        <div className="mt-6 flex justify-center space-x-4">
        <Link to={'/dashboard/edit'}>
          <button className="px-4 py-2 bg-teal-500 text-white rounded-lg shadow hover:bg-teal-600 transition">
            Edit Profile
          </button>
        </Link>


         <Link to={'/dashboard/ChangePassword'}>
          <button className="px-4 py-2 bg-teal-500 text-white rounded-lg shadow hover:bg-teal-600 transition">
            Change Password
          </button>
        </Link>
         
        </div>
      </div>
    </div>
    </>
  );
};

export default Profile;
