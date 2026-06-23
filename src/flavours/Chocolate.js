import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlavourDetail.css'; // Common CSS for all flavour pages

function Chocolate() {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    alert("Item added to cart!");
  };

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h1>Chocolate Ice Cream</h1>
        
        <p className="description">
          Made with premium dark cocoa and fresh creamy milk. 
          It’s a rich, velvet-smooth treat for every chocolate lover!
        </p>

        <div className="price-section">
          <h3>Prices</h3>
          <div className="price-row">
            <span>Small Cup — Rs 150</span>
            <button className="add-btn" onClick={handleAddToCart}>Add to Cart</button>
          </div>
          <div className="price-row">
            <span>Medium Cup — Rs 220</span>
            <button className="add-btn" onClick={handleAddToCart}>Add to Cart</button>
          </div>
          <div className="price-row">
            <span>Large Cup — Rs 300</span>
            <button className="add-btn" onClick={handleAddToCart}>Add to Cart</button>
          </div>
        </div>

        <div className="navigation-btns">
          <button className="view-cart" onClick={() => navigate('/cart')}>View Cart</button>
          <button className="back-btn" onClick={() => navigate('/flavours')}>Back</button>
        </div>
      </div>
    </div>
  );
}

export default Chocolate;