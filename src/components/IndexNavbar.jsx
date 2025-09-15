import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const IndexNavbar = () => {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        {/* Brand */}
        <span className="navbar-brand fw-bold fs-3 me-4">Ekart</span>

        {/* Right Side: Auth Buttons */}
        <div className="d-flex ms-auto">
          {token ? (
            <button
              className="btn btn-outline-danger ms-lg-3"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <>
              <Link className="btn btn-outline-primary me-2" to="/login">
                Login
              </Link>
              <Link className="btn btn-primary" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default IndexNavbar;
