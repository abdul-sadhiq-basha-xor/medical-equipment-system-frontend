import React from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import '../styles/PrivateLayout.css';

const PrivateLayout = ({ children }) => {
  const { logout, username, role } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // clears context + localStorage
    navigate("/"); // redirect to login
  };

  return (
    <div className="private-layout">
      {/* Navbar */}
      <nav className="private-navbar">
        <div className="brand">Medical Equipment System</div>
        <div className="user-info">
          <span>
            {username} - {role}
          </span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* Page content */}
      <div className="private-content">{children}</div>
    </div>
  );
};

export default PrivateLayout;
