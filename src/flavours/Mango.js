import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlavourDetail.css';

function Mango() {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h1>Mango Ice Cream</h1>
        <p className="description">
          Made with the king of fruits! Real Alphonso mango pulp mixed with 
          fresh farm milk for a tropical delight.
        </p>
        <div className="price-section">
          <h3>Prices</h3>
          <div className="price-row"><span>Small Cup — Rs 160</span><button className="add-btn">Add to Cart</button></div>
          <div className="price-row"><span>Medium Cup — Rs 240</span><button className="add-btn">Add to Cart</button></div>
          <div className="price-row"><span>Large Cup — Rs 320</span><button className="add-btn">Add to Cart</button></div>
        </div>
        <div className="navigation-btns">
          <button className="view-cart" onClick={() => navigate('/cart')}>View Cart</button>
          <button className="back-btn" onClick={() => navigate('/flavours')}>Back</button>
        </div>
      </div>
    </div>
  );
}

export default Mango;