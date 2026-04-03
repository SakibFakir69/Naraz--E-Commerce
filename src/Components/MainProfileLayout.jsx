// src/components/ManProfile.jsx

import { CgProfile } from "react-icons/cg";
import { MdDashboard, MdMessage } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../Provider/ContextProvider";
import Cookies from "js-cookie";
import { BookTemplateIcon, ChartBar, CoinsIcon, MarsStroke, StoreIcon } from "lucide-react";
import { RiCoinLine } from "react-icons/ri";

const MainProfileLayout = () => {
  // Todo next topic show login user rollbase here
  // const userRoll = {roll: 'admin', rolls:'customer'};

  const { token, setToken, getProfile, loginUser, updateProfile } =
    useContext(AuthContext);

  const navigate = useNavigate();

  const LoginUserInfo = loginUser?.user;

  console.log("update profile mainProfile dash : ", updateProfile);

  console.log("MainProfileLogin User : ", getProfile);

  // handleLogOut
  const handleLogOut = () => {
    Cookies.remove("token", { path: "/" });
    setToken("");
    navigate("/");
  };

  // Helper for NavLink active class
  const activeClass = ({ isActive }) =>
    isActive
      ? "flex items-center px-4 py-2  bg-teal-500 rounded-lg text-gray-900"
      : "flex items-center px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg";

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 px-4 py-8 bg-white border-r dark:bg-gray-900 dark:border-gray-700">
        <div className="flex flex-col items-center mt-6 -mx-2">
          <h4 className="capitalize text-center my-1 text-primary  font-medium  dark:text-gray-200">
            {LoginUserInfo?.role === "shop_owner"
              ? "Shop Owner"
              : LoginUserInfo?.role}
          </h4>

          <img
            className="object-cover  w-24 h-24 mx-2 rounded-full border-4 border-teal-400"
            src={updateProfile?.profile_picture || getProfile?.profile_picture}
            alt="avatar"
          />

          <h4 className="mx-2 mt-2 font-medium text-gray-800 dark:text-gray-200">
            {updateProfile?.first_name || getProfile?.first_name || "Guest"}
          </h4>

          {/* <p className="mx-2 mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
           {LoginUserInfo?.email}
          </p> */}
        </div>

        <nav className="flex flex-col justify-between flex-1 mt-6">
          {/* RoleBase Condition here */}

          {LoginUserInfo?.role === "shop_owner" && (
            <>
              {" "}
              <NavLink to="/dashboard/user" className={activeClass}>
                <MdDashboard size={20} />
                <span className="mx-4 font-medium ">Dashboard</span>
              </NavLink>
              <NavLink to="/dashboard/profile" className={activeClass}>
                <CgProfile size={20} />
                <span className="mx-4 font-medium">My Profile</span>
              </NavLink>
              <NavLink to="/dashboard/orders" className={activeClass}>
                <MdDashboard size={20} />
                <span className="mx-4 font-medium">All Orders</span>
              </NavLink>
              <NavLink to="/dashboard/BrandUpload" className={activeClass}>
                <MdDashboard size={20} />
                <span className="mx-4 font-medium">Shop UpLoad </span>
              </NavLink>
              <NavLink to="/dashboard/ShopList" className={activeClass}>
                <MdDashboard size={20} />
                <span className="mx-4 font-medium">Shop List</span>
              </NavLink>
              {/* chat page for shop owner */}
                 <NavLink to="/dashboard/shopowner-chat" className={activeClass}>
                <MdMessage size={20} />
                <span className="mx-4 font-medium">Chat</span>
              </NavLink>

              {/* start */}
              <NavLink to="/dashboard/Template" className={activeClass}>
                <BookTemplateIcon />
                <span className="mx-4 font-medium">Template</span>
              </NavLink>
            
              <NavLink to="/dashboard/top-up" className={activeClass}>
                <CoinsIcon />
                <span className="mx-4 font-medium">Top Up</span>
              </NavLink>
              <NavLink to="/dashboard/transaction" className={activeClass}>
                <RiCoinLine />
                <span className="mx-4 font-medium">Transaction</span>
              </NavLink>

              {/* marketing */}
              <NavLink to={'/dashboard/marketing'} className={activeClass}>
              <StoreIcon/>
              <span className="mx-4 font-semibold">Marketing</span>

              </NavLink>


              {/* end */}
              {/* <NavLink to="/dashboard/productCreate" className={activeClass}>
                <MdDashboard size={20} />
                <span className="mx-4 font-medium">Product UpLoad </span>
              </NavLink> */}
              <NavLink to="/dashboard/ShopSetting" className={activeClass}>
                <MdDashboard size={20} />
                <span className="mx-4 font-medium">Shop Settings</span>
              </NavLink>
            </>
          )}

          {!LoginUserInfo?.role === "shop_owner" && (
            <div>
              <NavLink
                to="/dashboard/profile"
                className={`${activeClass} hidden`}
              >
                <CgProfile size={20} />
                <span className="mx-4 font-medium">My Profile</span>
              </NavLink>
             
            </div>
          )}
          {/* for customer chat page */}
          {LoginUserInfo?.role === "customer" && (
            
            <div>
                 <NavLink to="/dashboard/customer-chat" className={activeClass}>
                <MdMessage size={20} />
                <span className="mx-4 font-medium">Chat</span>
              </NavLink>
            </div>
         
          )}

          {/* <NavLink to="/dashboard/edit" className={activeClass}>
            <IoSettingsOutline size={20} />
            <span className="mx-4 font-medium">Settings</span>
          </NavLink> */}

          <button to="/" className={`${activeClass} mt-20 flex`}>
            <IoSettingsOutline size={20} />

            <button
              type="button"
              onClick={handleLogOut}
              className="mx-4 font-medium"
            >
              LogOut
            </button>
          </button>
        </nav>
      </aside>

      {/* Main content area */}
      <main className="flex-1 p-6 bg-gray-50 dark:bg-gray-800">
        {/* Outlet renders the child route component (Dashboard, Profile, etc.) */}
        <Outlet />
      </main>
    </div>
  );
};

export default MainProfileLayout;
