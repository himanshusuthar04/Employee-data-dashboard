import React from "react";
import { useNavigate } from "react-router-dom";
import "./Employee404.css";

const Employee404 = () => {
  const navigate = useNavigate();

  function handleClick() {
    navigate("/");
  }

  return (
    <div className="error-container">
      <div className="error-card">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Page Not Found</h2>
        <p className="error-text">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <button className="home-btn" onClick={handleClick}>
          Go to Home Page
        </button>
      </div>
    </div>
  );
};

export default Employee404;