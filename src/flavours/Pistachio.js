import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlavourDetail.css';

function Pistachio() {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h1>Pistachio Ice Cream</h1>
        <p className="description">
          Rich and nutty! Loaded with roasted pistachios and 
          fresh farm milk for a premium traditional taste.
        </p>
        <div className="price-section">
          <h3>Prices</h3>
          <div className="price-row"><span>Small Cup — Rs 180</span><button className="add-btn">Add to Cart</button></div>
          <div className="price-row"><span>Medium Cup — Rs 260</span><button className="add-btn">Add to Cart</button></div>
          <div className="price-row"><span>Large Cup — Rs 350</span><button className="add-btn">Add to Cart</button></div>
        </div>
        <div className="navigation-btns">
          <button className="view-cart" onClick={() => navigate('/cart')}>View Cart</button>
          <button className="back-btn" onClick={() => navigate('/flavours')}>Back</button>
        </div>
      </div>
    </div>
  );
}

export default Pistachio;