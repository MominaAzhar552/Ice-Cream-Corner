import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>IceCreamCorner</h3>
          <p>Serving happiness in every scoop since 2026.</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/flavours">Flavours</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <span>Facebook</span> | <span>Instagram</span> | <span>Twitter</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 IceCreamCorner | Designed with ❤️</p>
      </div>
    </footer>
  );
}

export default Footer;