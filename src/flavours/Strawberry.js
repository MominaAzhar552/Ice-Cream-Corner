import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlavourDetail.css';

function Strawberry() {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h1>Strawberry Ice Cream</h1>
        <p className="description">
          Sourced from fresh, hand-picked strawberries and blended with thick cream. 
          A refreshing fruity burst in every bite!
        </p>
        <div className="price-section">
          <h3>Prices</h3>
          <div className="price-row"><span>Small Cup — Rs 150</span><button className="add-btn">Add to Cart</button></div>
          <div className="price-row"><span>Medium Cup — Rs 220</span><button className="add-btn">Add to Cart</button></div>
          <div className="price-row"><span>Large Cup — Rs 300</span><button className="add-btn">Add to Cart</button></div>
        </div>
        <div className="navigation-btns">
          <button className="view-cart" onClick={() => navigate('/cart')}>View Cart</button>
          <button className="back-btn" onClick={() => navigate('/flavours')}>Back</button>
        </div>
      </div>
    </div>
  );
}

export default Strawberry;