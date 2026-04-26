import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { userTokenn } = useContext(AuthContext);

  if (userTokenn) {
    return <>{children}</>;
  } else {
    return <Navigate to="/Login" />;
  }
}