import { Link, useNavigate } from "react-router";

import Cookies from "js-cookie";
import login from "../../src/assets/loginchat.png";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useContext, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/ContextProvider";
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import api from "../Axios/AxiosApiInstance";



const Login = () => {
  

  const { setToken, loginUser, setLoginUser } = useContext(AuthContext);
  const navigate = useNavigate();
    const [showPassword, setShowPassword ] = useState(false);

  console.log("Login User : ", loginUser);


  // useing React hook form
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm();

 

  const onSubmit = async (data) => {

    console.log("form click")

    console.log(data , errors)
    
    console.log(data , 'login data');

    // Todo next topic

    // Post login data
    try {
      const res = await api.post("/account/auth/token/",
        data
      );

      console.log(res);

      const users = await res.data;
      console.log("login user : ", res.data);
      setLoginUser(users);

      if (res.status === 200 || res.status === 201) {
        toast.success("Success Fully Login  ");

        // Navigate after toast shows
        setTimeout(() => {
          navigate("/dashboard/user");
        }, 1000);
      }

      // set cookie here
      Cookies.set("token", users.access, { expires: 7 });

      setToken(users.access);

      // localStorage.setItem('token', JSON.stringify(users?.access_token)  );
    } catch (err) {
      console.log(err);

      toast.error("Login Failed! Check your email/password.", {
        position: "top-right",
      });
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
          <div className="flex-1">
            <img className="rounded-2xl" src={login} alt="login" />
          </div>

          <div className="card  bg-base-100  flex-1 shrink-0 shadow-2xl">
            <ToastContainer />

            <h1 className="text-5xl font-bold text-center text-[#26dac8] my-4">
              Login Here
            </h1>

            {/*Form here  */}
            <form onSubmit={handleSubmit(onSubmit)} className="card-body">
              <fieldset className="fieldset">
                <div>
                  <label className="label text-2xl text-black">Email</label>
                  <input
                    {...register("email", { required: true, maxLength: 30 })}
                    type="email"
                    className="input text-xl w-full focus:outline-none"
                    placeholder="Email"
                  />

                  {/* errors will return when field validation fails  */}
                  {errors.email && <span>This field is required</span>}
                </div>

                <div className="relative">
                  <label className="label text-2xl text-black">Password</label>
                  <input
                    {...register("password", { required: true, maxLength: 20 })}
                    type={showPassword ? "text" : "password"}
                    className="input text-xl w-full focus:outline-none"
                    placeholder="Password"
                  />

                  <span
                    onClick={handleShowHidden}
                    className="text-2xl absolute top-10 right-3"
                  >
                    {showPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash>}
                  </span>

                  {/* errors will return when field validation fails  */}
                  {errors.password && <span>This field is required</span>}
                </div>

                <div className="text-end">
                  <Link
                     to="/forgot-password"
                    className="link link-primary  text-sm"
                  >
                    Forgot Password
                  </Link>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn bg-[#26dac8] min-w-2/4 text-2xl mt-4"
                  >
                    Login
                  </button>
                </div>
              </fieldset>

              <div>
                <p className="capitalize text-sm">
                  {" "}
                  don't have an account ?{" "}
                  <Link to="/register" className="link link-primary">
                    Register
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

export default Login;
