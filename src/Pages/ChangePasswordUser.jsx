import axios from "axios";
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { AuthContext } from "../Provider/ContextProvider";
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import api from "../Axios/AxiosApiInstance";



const ChangePasswordUser = () => {
    const {token} = useContext(AuthContext);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword ] = useState(false);
 

  const navigate = useNavigate("");

  // Handle OTP after register
  const handleChangePassword = async (e) => {
    e.preventDefault();

    // resetInput field
    // setNewPassword("");
    // setOldPassword("");
    // setConfirmPassword("")

   
    const payload = {
  old_password: oldPassword,
  new_password: newPassword,
  confirm_password: confirmPassword,
};


    // console.log(payload)
    // Post Change Password here
    try {
      const res = await api.post("/account/change-password/",
        payload,

        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );


      const users = await res?.data;
      console.log(" Change Password  : ", users);

      if (res.status === 200 || res.status === 201) {
        toast.success("successfully Change Your Password ");

        setTimeout(() => {
          navigate("/login");
        }, 1000);
      }
    } catch (err) {
      console.log(err.message);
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
          <ToastContainer />

          <div className="card lg:min-w-[430px] bg-base-100  flex-1 shrink-0 shadow-2xl">
            <h1 className="text-2xl text-[#26dac8] my-2 font-bold text-center">
              Change Your Password
            </h1>

            {/*Form here  */}
            <form onSubmit={handleChangePassword} className="card-body">
              <fieldset className="fieldset">
                <div className="relative">
                  <label className="label text-2xl text-black">
                    Old Password
                  </label>

                  <input
                    onChange={(e) => setOldPassword(e.target.value)}
                    value={oldPassword}
                    name="old_password"
                    type={showPassword ? "text" :  "password"}
                    className="input text-xl w-full focus:outline-none"
                    placeholder="Enter Your old_password"
                    required={true}
                  />
                  
                  <span onClick={handleShowHidden} className="text-2xl absolute top-10 right-3">
                    {showPassword ?    <FaEye ></FaEye> :  <FaEyeSlash ></FaEyeSlash>}
               
                 
                  </span>
                </div>

                <div className="relative">
                  <label className="label text-2xl text-black">
                    New Password
                  </label>
                  <input
                    onChange={(e) => setNewPassword(e.target.value)}
                    value={newPassword}
                    type={showPassword ?"text" : "password"}
                    name="new_password"
                    className="input w-full text-xl focus:outline-none"
                    placeholder="Enter Your new_password"
                    required={true}
                  />

                     <span onClick={handleShowHidden} className="text-2xl absolute top-10 right-3">
                    {showPassword ?    <FaEye ></FaEye> :  <FaEyeSlash ></FaEyeSlash>}
               
                 
                  </span>
                </div>

                <div>
                  <label className="label text-2xl text-black">
                    Confirm Password
                  </label>
                  <input
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    value={confirmPassword}
                    type="password"
                    name="confirm_password"
                    className="input w-full text-xl focus:outline-none"
                    placeholder="Enter Your confirm_password"
                    required={true}
                  />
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

export default ChangePasswordUser;
