import React, { useState } from 'react';
import './Checkout.css';
import axios from 'axios';

function Checkout() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    address: '',
    payment_method: 'Cash on Delivery (COD)'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Sahi URL path
      const response = await axios.post('http://127.0.0.1:8000/api/save-order/', formData);
      alert(response.data.message); 
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Backend se connect nahi ho saka!");
    }
  };

  return (
    <div className="unique-checkout-page">
      <div className="checkout-container-box">
        <h2 className="checkout-main-heading">Complete Your Order</h2>
        <form className="checkout-form-content" onSubmit={handleSubmit}>
          <div className="checkout-input-group">
            <input name="full_name" type="text" placeholder="Full Name" className="checkout-field" onChange={handleChange} required />
            <input name="phone" type="text" placeholder="Phone Number" className="checkout-field" onChange={handleChange} required />
          </div>
          <textarea name="address" placeholder="Delivery Address" className="checkout-area" onChange={handleChange} required></textarea>

          <div className="payment-method-section">
            <p>Select Payment Method:</p>
            <div className="payment-options">
              <label><input type="radio" name="payment_method" value="Cash on Delivery (COD)" onChange={handleChange} defaultChecked /> Cash on Delivery (COD)</label>
              <label><input type="radio" name="payment_method" value="Credit / Debit Card" onChange={handleChange} /> Credit / Debit Card</label>
              <label><input type="radio" name="payment_method" value="JazzCash / EasyPaisa" onChange={handleChange} /> JazzCash / EasyPaisa</label>
            </div>
          </div>
          <button type="submit" className="confirm-order-purple-btn">Confirm Order</button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;