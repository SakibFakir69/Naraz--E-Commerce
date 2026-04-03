// send BackEnd link:  http://localhost:5173/reset-Password



import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { useLocation, useNavigate, useParams,  } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { AuthContext } from "../Provider/ContextProvider";



const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConformPassword] = useState("");
  const [token, setToken] = useState("");
  const [success, setSuccess] = useState("");
  const [resetToken, setResetToken] = useState("");
      const [showPassword, setShowPassword ] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // sideEffect
  // READ TOKEN FROM EMAIL LINK
const { token: paramToken } = useParams();


useEffect(() => {
  const params = new URLSearchParams(location.search);
  const queryToken = params.get("token");

  setToken(paramToken || queryToken);

}, [location.search, paramToken]);


  
  //     // ResetPassword
  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.warning("Password does not match");
      return;
    }


    const payload = { 
      token : token,
      new_password: newPassword,
      re_new_password: confirmPassword,
    };


    try {
      const res = await axios.post("http://localhost:8000/account/password/reset/confirm/",

        payload

      );

      console.log("Password reset success:", res);

      if ((res.status === 200) | (res.status === 201)) {
        toast.success("Success Fully Login  ");

        // setSuccess(
        //   "Password reset successful. You can now log in with your new password"
        // );

        // 3 Reset input AFTER success
        setNewPassword("");
        setConformPassword("");
      
      }
        // navigate to login
        navigate("/login");
      
    } catch (err) {
      console.error(err.response?.data || err.message);
      // alert(err.response?.data?.error || "Invalid OTP or password");
      setSuccess("password or Invalid OTP");
    }
  };



  //   handle show hidden button 
  const handleShowHidden = () =>{
    setShowPassword(!showPassword);
  }



  return (
    <>
      <div className="hero  min-h-screen">
        <div className="hero-content flex-col lg:flex-row ">
          <div className="card lg:min-w-[430px] bg-base-100  flex-1 shrink-0 shadow-2xl">
            <h1 className="text-2xl text-[#26dac8] my-2 font-bold text-center">
              Rest Password
            </h1>

            <ToastContainer/>

            {/*Form here  */}
            <form onSubmit={handleResetPassword} className="card-body">
              <fieldset className="fieldset">

                <div className="relative">
                  <label className="label text-2xl text-black">
                    New Password
                  </label>
                  <input
                    onChange={(e) => setNewPassword(e.target.value)}
                    value={newPassword}
                    type={showPassword ? "text" : "password"}
                    className="input text-xl w-full focus:outline-none"
                    placeholder="new password"
                    required={true}
                  />

                  <span
                    onClick={handleShowHidden}
                    className="text-2xl absolute top-10 right-3"
                  >
                    {showPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>}
                  </span>
                </div>

                <div className="relative">
                  <label className="label text-2xl text-black">
                    Conform Password
                  </label>
                  <input
                    onChange={(e) => setConformPassword(e.target.value)}
                    value={confirmPassword}
                    type={showPassword ?"text" :"password"}
                    className="input text-xl w-full focus:outline-none"
                    placeholder="conform password"
                    required={true}
                  />
                  <span
                    onClick={handleShowHidden}
                    className="text-2xl absolute top-10 right-3"
                  >
                    {showPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>}
                  </span>

                </div>

                <div className="text-center">
                  {success && (
                    <p className="text-base text-success">{success}</p>
                  )}
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn bg-[#26dac8] min-w-2/4 text-2xl mt-4"
                  >
                    Submit
                  </button>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetPassword;
