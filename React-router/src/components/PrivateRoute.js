import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function PrivateRoute(props) {
  return props.auth ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute;
