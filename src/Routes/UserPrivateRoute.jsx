import React, { useContext } from "react";

import { AuthContext } from "../Provider/ContextProvider";
import { Navigate, Outlet } from "react-router";

const UserPrivateRoute = () => {
  const { token, loginUser } = useContext(AuthContext);

  const user = loginUser?.user; //  single source of truth
  const role = user?.role;

  console.log("Private Route User:", user);

  //  Not logged in
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  //  Role-based access
  if (role == "shop_owner") {
    // return <Navigate to="/unauthorized" replace />;
    return <Outlet/>
  }

 

  //  Authorized
  return <Outlet />;
};

export default UserPrivateRoute;
