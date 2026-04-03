import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import Cookies from "js-cookie";
import register from "../../src/assets/registerchat.png";
import axios from "axios";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import api from "../Axios/AxiosApiInstance";




const Register = () => {
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
const [showPassword, setShowPassword ] = useState(false);


  const navigate = useNavigate();

  // console.log(role);

  // Handle Register
  const handleRegister = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const first_name = form.first_name.value;
    const last_name = form.last_name.value;
    const username = form.username.value;
    const email = form.email.value;
    const role = form.select.value;
    const password = form.password.value;
    const confirm_password = form.conformPassword.value;

    // password match condition
    if (password !== confirm_password) {
      setError("Password Don't Not Match");
      return;
    } else {
      setError("");
    }

    const RegisterUserInfo = {
      first_name,
      last_name,
      username,
      email,
      password,
      role,
      confirm_password,
    };

    console.log(RegisterUserInfo);

    // form data reset
    // form.reset();

    // Todo next
    // Post data to server
    try {
      setLoading(true);

      const res = await api.post("/account/auth/register/",
        RegisterUserInfo
      );

      const users = await res?.data;

      console.log(users);

      if (res.status === 200 || res.status === 201) {
          Cookies.set("otp", users.otp);
          Cookies.set("token", users.token);
        
             
        navigate("/VerifyOTPRegister");
        return Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Registration Successfully Done ",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (err) {
      console.log(err.message);

      setSuccess("A user with that username already exists");
    } finally {
      setLoading(false);
    }
  };



  //   handle show hidden button 
  const handleShowHidden = () =>{
    setShowPassword(!showPassword);
  }




  return (
    <>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row ">
          {/* left */}
          <div className="flex-1">
            <img className="min-h-[780px] rounded-xl" src={register} alt="register" />
          </div>

          {/* Right */}
          <div className="card bg-base-100  flex-1 shrink-0 shadow-2xl">
            <h1 className="text-5xl text-teal-700 font-bold text-center my-4">
              Resister now!
            </h1>

            <form onSubmit={handleRegister} className="card-body">
              <fieldset className="fieldset">
                <div>
                  <label className="label text-2xl text-black">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="first_name"
                    className="input w-full text-xl focus:outline-none "
                    placeholder="Enter Your First Name"
                    required={true}
                  />
                </div>

                <div>
                  <label className="label text-2xl text-black">Last Name</label>
                  <input
                    type="text"
                    name="last_name"
                    className="input w-full text-xl focus:outline-none "
                    placeholder="Enter Your Last Name"
                    required={true}
                  />
                </div>

                <div>
                  <label className="label text-2xl text-black">FullName</label>
                  <input
                    type="text"
                    name="username"
                    className="input w-full text-xl focus:outline-none "
                    placeholder="Enter Your Name"
                    required={true}
                  />
                </div>

                <div>
                  <label className="label text-2xl text-black">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="input w-full text-xl focus:outline-none"
                    placeholder="Enter Your Email"
                    required={true}
                  />
                </div>

                 {/* ERROR MESSAGE */}
      {success && (
        <p className="text-error text-base font-medium">
          {success}
        </p>
      )}

                <div className="flex flex-col gap-1">
                  <label className=" text-2xl text-black">Role</label>

                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    name="select"
                    className="w-full text-xl px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="">-- Select Role --</option>
                    <option value="customer">Customer</option>
                    <option value="shop_owner">Shop Owner</option>
                  </select>
                </div>

                <div className="relative">
                  <label className="label text-2xl text-black">Password</label>
                  <input
                    type={showPassword ? "text" :"password"}
                    name="password"
                    className="input w-full focus:outline-none text-xl"
                    placeholder="Password"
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
                    type={showPassword ? "text" : "password"}
                    name="conformPassword"
                    className="input w-full focus:outline-none text-xl"
                    placeholder="Password"
                    required={true}
                  />
                  
                  <span
                    onClick={handleShowHidden}
                    className="text-2xl absolute top-10 right-3"
                  >
                    {showPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>}
                  </span>
                </div>

                <div>
                  <p className="text-xl text-red-400 ">{error}</p>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn text-2xl bg-teal-700 text-white mt-4 min-w-2/4"
                  >
                    Register
                  </button>
                </div>
              </fieldset>

              <div className="text-center">
                <p className="capitalize text-sm">
                  {" "}
                  have an account ?{" "}
                  <Link to="/login" className="link link-primary">
                    Login
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
