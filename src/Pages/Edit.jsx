import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/ContextProvider";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router";
import api from "../Axios/AxiosApiInstance";


const Edit = () => {
    
  const { token, loginUser,updateProfile, setUpdateProfile } = useContext(AuthContext);
  const LoginUserInfo = loginUser?.user; // from your AuthContext
  const navigate = useNavigate();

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


  // 2) Handle file input change (preview)
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfile((p) => ({ ...p, profile_picture: file }));
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };


  // 3) Submit update
  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    const userId = LoginUserInfo?.id || LoginUserInfo?._id;
    if (!userId) {
      setError("User ID not found. Please login again.");
      setSaving(false);
      return;
    }


    try {
      // Build multipart form data
      const formData = new FormData();
      formData.append("username", e.target.username.value);
      formData.append("first_name", e.target.first_name.value);
      formData.append("last_name", e.target.last_name.value); 
      formData.append("address", e.target.address.value);
      formData.append("phone_number", e.target.phone_number.value);


      // only append file if user selected new file
      if (profile.profile_picture && profile.profile_picture instanceof File) {
        formData.append("profile_picture", profile.profile_picture);
      }



      // Use PATCH if partial update; many Django APIs accept PATCH for partial updates
      const res = await api.patch(`/account/${userId}/`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('update profile : ',res.data)

      // handle response: update UI
      setSuccess("Profile updated successfully.");

      if(res.status === 200 | res.status ===201){
        toast.success("Profile updated successfully.");
        navigate("/dashboard/profile")
      }
      // update local profile state using response (optional)
      const updated = res.data;
      setProfile((p) => ({
        ...p,
        name: updated.username || updated.name || p.name,
        first_name: updated.first_name || p.first_name,
        last_name : updated.last_name || p.last_name,
        address : updated.address || p.address,
        phone_number : updated.phone_number || p.phone_number,
        
        profile_picture: updated.profile_picture || p.profile_picture,
      }));
      setImagePreview(updated.profile_picture || imagePreview);
      setUpdateProfile(res.data);

    } catch (err) {
      console.error("Update profile error:", err);
      // try to read server error message
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        "Failed to update profile.";
      setError(msg);
    } finally {
      setSaving(false);
    }
  };





    return (
        <>
            
<div className="hero min-h-screen bg-gray-100">
  <div className="hero-content flex-col lg:flex-row-reverse w-full max-w-3xl mx-auto">
    {/* Card */}
    <div className="card bg-white flex-1 shadow-2xl rounded-2xl w-full">
      <ToastContainer/>
      {/* Header */}
      <div className="flex flex-col items-center py-6 bg-teal-500 rounded-t-2xl">
        <div className="avatar mb-4">
          <div className="w-24 h-24 rounded-full ring-4 ring-white overflow-hidden">
            <img
              src={imagePreview || profile.profile_picture || "/default-avatar.png"}
              alt="avatar"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-white text-center">Update Profile</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleUpdate} className="card-body p-6 space-y-4">
        {loading ? (
          <p className="text-center text-gray-500">Loading profile...</p>
        ) : (
          <>
            {/* Error / Success Messages */}
            {error && (
              <div className="text-red-600 bg-red-100 p-2 rounded">{error}</div>
            )}
            {success && (
              <div className="text-green-600 bg-green-100 p-2 rounded">{success}</div>
            )}

            {/* First Name */}
            <div>
              <label className="label text-xl font-medium text-gray-700">First Name</label>
              <input
                type="text"
                name="first_name"
                defaultValue={profile.first_name}
                className="input w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
                placeholder="Enter Your First Name"
                required
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="label text-xl font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                name="last_name"
                defaultValue={profile.last_name}
                className="input w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
                placeholder="Enter Your Last Name"
                required
              />
            </div>

            {/* Username */}
            <div>
              <label className="label text-xl font-medium text-gray-700">Username</label>
              <input
                type="text"
                name="username"
                defaultValue={profile.username}
                className="input w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
                placeholder="Enter Your Username"
                required
              />
            </div>

            {/* Address */}
            <div>
              <label className="label text-xl font-medium text-gray-700">Address</label>
              <input
                type="text"
                name="address"
                defaultValue={profile.address}
                className="input w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
                placeholder="Enter Your Address"
                required
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="label text-xl font-medium text-gray-700">Phone Number</label>
              <input
                type="text"
                name="phone_number"
                defaultValue={profile.phone_number}
                className="input w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none"
                placeholder="Enter Your Phone Number"
                required
              />
            </div>

            {/* Change Picture */}
            <div>
              <label className="label text-xl font-medium text-gray-700">Change Picture</label>
              <input
                type="file"
                id="file"
                name="changePhoto"
                accept="image/*"
                onChange={handleFileChange}
                className="file-input file-input-bordered w-full focus:ring-2 focus:ring-teal-400"
              />
            </div>

            {/* Submit Button */}
            <div className="text-center mt-4">
              <button
                type="submit"
                className="btn bg-teal-500 text-white text-2xl px-10 py-3 rounded-xl hover:bg-teal-600 transition disabled:opacity-50"
                disabled={saving}
              >
                {saving ? "Saving..." : "Update Profile"}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  </div>
</div>

        </>
    );
};

export default Edit;