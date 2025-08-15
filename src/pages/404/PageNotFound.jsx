import React from "react";
import "./PageNotFound.css";
import { Link } from "react-router";

const PageNotFound = () => {
  return (
    <div className="notfound-container">
      <h1>404</h1>
      <p>Oops! The page you are looking for doesn’t exist.</p>
      <Link to="/" className="home-btn">
        Go to Home
      </Link>
    </div>
  );
};

export default PageNotFound;
