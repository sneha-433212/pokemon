import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Make sure this file exists

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          Pokédex
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
