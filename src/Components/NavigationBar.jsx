import Cookies from "js-cookie";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { FaCartPlus } from "react-icons/fa6";
import logo from "../../src/assets/2.png";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/ContextProvider";
import axios from "axios";
import api from "../Axios/AxiosApiInstance";

const NavigationBar = () => {
  const {
    token,
    setToken,
    loginUser,
    updateProfile,
    getProfile,
    setProfile,
    countCart,
    CountOfCart,
  } = useContext(AuthContext);

  console.log(updateProfile, " profile ");

  const [loading, setLoading] = useState(true);
  const { pathname } = useLocation();
  console.log(pathname, "path");
  

  const LoginUserInfo = loginUser?.user;

  console.log("navLogin", LoginUserInfo);

  const navigate = useNavigate();

  // Get single login  user here
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `/account/${LoginUserInfo?.id}/`

          // {
          //   headers: {
          //     Authorization: `Bearer ${token}`,   // VERY IMPORTANT
          //   },
          // }
        );

        console.log("Nav Login get User :", res.data);
        setProfile(res.data);
      } catch (err) {
        console.error("Profile API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [LoginUserInfo?.id, setProfile, token]);

  //  Get  Token  here
  useEffect(() => {
    const token = Cookies.get("token");

    if (token) {
      setToken(token);
    }

    console.log("Navbar token:", token);
  }, [setToken]);

  console.log("navbar token : ", token);

  // navLink
  const navLinks = (
    <>
      <li className="text-2xl">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-teal-700 " : "text-black"
          }
          to="/"
        >
          {" "}
          Home{" "}
        </NavLink>
      </li>

      <li className="text-2xl">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-teal-700 " : "text-black"
          }
          to="/product"
        >
          Products
        </NavLink>
      </li>
      {/* 
      <li className="text-2xl">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-red-500 " : "text-black"
          }
          to="/shop"
        >
          Shop
        </NavLink>
      </li> */}

      <li className="text-2xl">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-teal-700 " : "text-black"
          }
          to="/marketing"
        >
          Marketing
        </NavLink>
      </li>
    </>
  );

  // handleLogOut
  const handleLogOut = () => {
    Cookies.remove("token");
    setToken("");
    navigate("/");
  };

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
    <>
      <div className="navbar shadow-sm ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {navLinks}
            </ul>
          </div>

          <Link to="/">
            {" "}
            <img className="max-w-24 md:block hidden" src={logo} alt="logo" />
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className=" space-x-6 lg:flex flex-row gap-2 items-center">
            {navLinks}
          </ul>
        </div>

        {/* Coditional Show user Base on Token  */}
        {token ? (
          <div className="navbar-end relative">
            {/* <button className=" btn mr-4 items-center">
  Cart <div className="badge badge-sm badge-secondary">+99</div>
</button> */}
            {CountOfCart > 0 && (
              <Link to={"/addToCart"}>
                {" "}
                <FaCartPlus className="text-4xl mr-8 text-teal-600 "></FaCartPlus>
              </Link>
            )}
            <p className="text-2xl absolute text-primary bg-gray-200 p-1 rounded-full -top-8 right-14">
              {" "}
              {CountOfCart > 0 && CountOfCart}{" "}
            </p>
            <div className="flex-none">
              <div className="dropdown dropdown-end relative z-30">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="min-w-14 rounded-full object-cover md:mr-10">
                    <img
                      alt="Profile"
                      className="w-14 h-14 rounded-full object-cover"
                      src={
                        updateProfile?.profile_picture ||
                        getProfile?.profile_picture ||
                        "https://img.icons8.com/color-glass/48/human-head.png"
                      }
                    />
                  </div>
                </div>

                <ul
                  tabIndex="-1"
                  className="menu menu-sm dropdown-content bg-teal-400 rounded-box z-1 mt-3 min-w-34 p-2 shadow"
                >
                  {LoginUserInfo?.role === "shop_owner" ? (
                    <li>
                      <Link
                        to="/dashboard/user"
                        className="justify-between text-xl hover:bg-gray-200"
                      >
                        My Profile
                      </Link>
                    </li>
                  ) : (
                    <li>
                      <Link
                        to="/dashboard/profile"
                        className="justify-between text-xl hover:bg-gray-200"
                      >
                        My Profile
                      </Link>
                    </li>
                  )}

                  <li>
                    <button
                      onClick={handleLogOut}
                      className="text-xl hover:bg-gray-200"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="navbar-end">
            <Link to="/login" className="btn bg-teal-700 text-white text-xl ">
              Login
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default NavigationBar;
