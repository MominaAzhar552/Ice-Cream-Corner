import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlavourDetail.css';

function Blueberry() {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h1>Blueberry Ice Cream</h1>
        <p className="description">
          A perfect blend of wild blueberries and creamy goodness. 
          Sweet, tangy, and absolutely refreshing!
        </p>
        <div className="price-section">
          <h3>Prices</h3>
          <div className="price-row"><span>Small Cup — Rs 170</span><button className="add-btn">Add to Cart</button></div>
          <div className="price-row"><span>Medium Cup — Rs 250</span><button className="add-btn">Add to Cart</button></div>
          <div className="price-row"><span>Large Cup — Rs 330</span><button className="add-btn">Add to Cart</button></div>
        </div>
        <div className="navigation-btns">
          <button className="view-cart" onClick={() => navigate('/cart')}>View Cart</button>
          <button className="back-btn" onClick={() => navigate('/flavours')}>Back</button>
        </div>
      </div>
    </div>
  );
}

export default Blueberry;