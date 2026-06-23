import React from 'react';
import './About.css';
import aboutImage from '../assets/ice-cream-png-9385 2.png'; // Aapka logo ya koi achi image

function About() {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-content">
          <h2>About IceCreamCorner</h2>
          <p>
            Welcome to <strong>IceCreamCorner</strong>! We started our journey in 2026 with a simple mission: 
            to serve the most delicious, creamy, and fresh ice cream in town.
          </p>
          <p>
            Every scoop we serve is made with 100% fresh milk and premium ingredients. 
            Whether you love classic Vanilla or exotic Blueberry, we have something special for everyone.
          </p>
        </div>
        <div className="about-img">
          <img src={aboutImage} alt="Our Story" />
        </div>
      </div>
    </div>
  );
}

export default About;