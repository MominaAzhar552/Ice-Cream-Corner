import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

function Cart() {
  const navigate = useNavigate();

  return (
    <div className="cart-page-container">
      <div className="cart-card">
        <h2 className="cart-title">Shopping Cart</h2>
        
        <div className="cart-items-list">
          {/* Example Item 1 */}
          <div className="cart-item">
            <div className="item-info">
              <h3>Chocolate Ice Cream</h3>
              <p>Size: Large</p>
            </div>
            <div className="item-actions">
              <span className="price">Rs 300</span>
              <button className="remove-btn">Remove</button>
            </div>
          </div>

          {/* Example Item 2 */}
          <div className="cart-item">
            <div className="item-info">
              <h3>Mango Ice Cream</h3>
              <p>Size: Medium</p>
            </div>
            <div className="item-actions">
              <span className="price">Rs 240</span>
              <button className="remove-btn">Remove</button>
            </div>
          </div>
        </div>

        <div className="cart-summary">
          <h3>Total: Rs 540</h3>
          <div className="cart-buttons">
            <button className="add-more-btn" onClick={() => navigate('/flavours')}>Add More</button>
            <button className="checkout-now-btn" onClick={() => navigate('/checkout')}>Checkout Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;