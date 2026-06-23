import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import artImage from '../assets/art-image.png.png'; 

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="text-area">
          <span className="welcome-tag">Welcome to</span>
          <h1 className="main-title">ICE CREAM CORNER</h1>
          <p className="sub-text">
            Delicious creamy ice creams made with love. Taste happiness in every scoop.
          </p>
          <button className="order-btn" onClick={() => navigate('/flavours')}>
            Order Now
          </button>
        </div>
        <div className="image-area">
          <img src={artImage} alt="Ice Cream Art" className="hero-img" />
        </div>
      </div>

      {/* About & Contact Section */}
      <div className="info-sections-bg">
        <div className="info-content">
          <h2>About Us</h2>
          <p>IceCreamCorner has been serving delicious ice creams since 2010. We use fresh ingredients and unique flavours to make every scoop special and enjoyable.</p>
          
          <h2>Contact Us</h2>
          <p>Have questions? Contact us anytime. We love hearing from our customers!</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bottom-bar">
        2026 IceCreamCorner .
      </div>
    </div>
  );
}

export default Home;