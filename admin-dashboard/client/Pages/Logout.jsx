import React, { useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../StateStoreManagement/StateStoreManagement";
import "./Pages.css";

export default function Logout() {
  const { LogoutUser } = useAuth();

  useEffect(() => {
    if (typeof LogoutUser === "function") {
      LogoutUser();
    }
  }, [LogoutUser]);

  return (
    <div className="status-box">
      <h1 className="status-title">You have been logged out</h1>
      <p className="status-text">
        Your session token has been cleared. Log in again whenever you want to
        access your account.
      </p>
      <Link to="/login" className="page-link-btn">
        Log In Again
      </Link>
    </div>
  );
}

// import React from "react";
// import { useEffect } from "react";
// import { Navigate } from "react-router-dom";
// import { useAuth } from "../StateStoreManagement/StateStoreManagement";
// import "./Pages.css";

// export default function Logout() {
//   const { Logoutuser } = useAuth();

//   useEffect(() => {
//     Logoutuser();
//   }, []);

//   return <Navigate to="/login" />;
// }
