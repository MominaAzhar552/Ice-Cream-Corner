import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlavourDetail.css';

function Caramel() {
  const navigate = useNavigate();

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h1>Caramel Ice Cream</h1>
        <p className="description">
          Silky smooth caramel swirled into rich vanilla cream. 
          A sweet and salty delight for your taste buds.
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

export default Caramel;