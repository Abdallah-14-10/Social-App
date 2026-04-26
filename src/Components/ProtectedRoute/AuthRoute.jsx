import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function AuthRoute({ children }) {
  const { userTokenn } = useContext(AuthContext);

  if (userTokenn) {
    return <Navigate to="/home" />;
  } else {
    return children;
  }
}