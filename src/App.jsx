import { Route, Routes } from "react-router";
import "./App.css";
import MainLayOut from "./Components/MainLayOut";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import Products from "./Components/Products";
import Register from "./Pages/Register";
import NotFound from "./Components/NotFound";
import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";
import UpdateProfile from "./Pages/UpdateProfile";
import VerifyOtpRegister from "./Pages/VerifyOtpRegister";
import Profile from "./Pages/Profile";
import VerifyOtpForgotPassword from "./Pages/VerifyOtpForgotPassword";

import Shop from "./Pages/Shop";
import MainProfileLayout from "./Components/MainProfileLayout";
import ProfileDashboard from "./Pages/ProfileDashboard";
import UserPrivateRoute from "./Routes/UserPrivateRoute";
import BrandUploadUI from "./Pages/BrandUploadUI";
import ProductUpload from "./Pages/ProductUpload";
import AllOrders from "./Pages/AllOrders";
import OrderDetails from "./Pages/OrderDetails";
import SingleProductDetails from "./Pages/SingleProductDetails";
import Marketing from "./Pages/Marketing";

import ChangePasswordUser from "./Pages/ChangePasswordUser";
import AddToCart from "./Pages/AddToCart";

import SingleShopDetails from "./Pages/SingleShopDetails";
import ShopSetting from "./Pages/ShopSetting";
import VerifyEmailLink from "./Pages/VerifyEmailLink";
import Checkout from "./Pages/Checkout";
import Edit from "./Pages/Edit";
import Templates from "./Pages/template/Template";
import TopUpPages from "./Pages/topup/TopUpPages";
import Transaction from "./Pages/transaction/Transaction";
import CustomerChat from "./Pages/customer/CustomerChat";
import ShopChat from "./Pages/shop/ShopChat";
import TemplateCreate from "./Components/template/TemplateCreate";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayOut />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="verify-otp-register" element={<VerifyOtpRegister />} />
        <Route path="account/auth/verify-email-link/:token" element={<VerifyEmailLink />} />
        <Route path="product" element={<Products />} />
        <Route path="product/:id" element={<SingleProductDetails />} />
        <Route path="addToCart" element={<AddToCart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="marketing" element={<Marketing />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="forgot-password/:token" element={<ForgotPassword />} />
        <Route path="verify-otp-forgot-password" element={<VerifyOtpForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="reset-password/:token" element={<ResetPassword />} />
        <Route path="updateProfile" element={<UpdateProfile />} />
        <Route path="*" element={<NotFound />} />

        {/* Dashboard / Profile Layout */}
        <Route element={<MainProfileLayout />}>
          <Route element={<UserPrivateRoute />}>
            <Route path="dashboard/user" element={<ProfileDashboard />} />
            <Route path="dashboard/BrandUpload" element={<BrandUploadUI />} />
            <Route path="dashboard/ShopList" element={<Shop />} />
            <Route path="dashboard/SingleShopDetails/:id" element={<SingleShopDetails />} />
            <Route path="dashboard/ShopSetting" element={<ShopSetting />} />
            <Route path="dashboard/Template" element={<Templates />} />
            <Route path="/dashboard/create-template" element={<TemplateCreate/>}/>
            {/* create template */}
            <Route path="dashboard/top-up" element={<TopUpPages />} />
            {/* marketing  */}
            <Route path="dashboard/marketing" element={<Marketing/>}/>
            <Route path="dashboard/transaction" element={<Transaction />} />
            <Route path="dashboard/ProductCreate" element={<ProductUpload />} />
            <Route path="dashboard/orders" element={<AllOrders />} />
            <Route path="dashboard/orders/:id" element={<OrderDetails />} />
            <Route path="dashboard/profile" element={<Profile />} />
            <Route path="dashboard/ChangePassword" element={<ChangePasswordUser />} />

            {/* Chat Routes (fixed) */}
            <Route path="dashboard/customer-chat" element={<CustomerChat />} />
            <Route path="dashboard/shopowner-chat" element={<ShopChat />} />
             <Route path="dashboard/create-template" element={<ShopChat />} />

            <Route path="dashboard/edit" element={<Edit />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
