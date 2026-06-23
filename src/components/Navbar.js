import React from 'react';
import { Link } from 'react-router-dom'; // Link import hona zaroori hai
import logo from '../assets/ice-cream-png-9385 2.png'; 
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        {/* --- Logo ko Link ke andar rakhein --- */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
          <img src={logo} alt="Ice Cream Corner Logo" />
          <span>IceCreamCorner</span>
        </Link>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li className="signin-btn"><Link to="/signin">Sign In</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;