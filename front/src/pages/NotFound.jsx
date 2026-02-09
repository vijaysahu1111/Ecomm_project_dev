import React from "react";
import { NavLink } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <h2 className="mb-3">Page Not Found</h2>
      <p className="text-muted text-center mb-4">
        The page you are looking for does not exist or has been moved.
      </p>

      <NavLink to="/" className="btn btn-dark rounded">
        Go Back to Home
      </NavLink>
    </div>
  );
};

export default NotFound;