

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../components/home.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    alert("Logout successfully");
    navigate("/login/");
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">TeamWorks</h2>

      <ul className="sidebar-links">
        <li>
          <Link to="/">🏠 Home</Link>
        </li>

        <li>
          <Link to="/profile/">Profile</Link>
        </li>

        <li>
          <Link to="/Createuser/">CreateUser</Link>
        </li>

        {token ? (
          
          <li>
            <button onClick={handleLogout} className="logout-btn">🚪 Logout</button>
          </li>
        ) : (
          <li>
            <Link to="/login">🔐 Login</Link>
          </li>

        )}
      </ul>
    </div>
  );
};

export default Sidebar;
