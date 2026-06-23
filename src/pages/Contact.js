import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-main-wrapper">
      <div className="contact-styled-card">
        <h2 className="title-text">Contact Us</h2>
        <p className="subtitle-text">Have questions? Reach out to us!</p>
        
        <form className="contact-form-grid">
          <div className="input-row">
            <input type="text" placeholder="Your Name" className="field-style" required />
            <input type="email" placeholder="Your Email" className="field-style" required />
          </div>
          
          <textarea placeholder="Your Message" className="textarea-style" required></textarea>
          
          <button type="submit" className="submit-purple-btn">Send Message</button>
        </form>

        <div className="location-details">
          <p>📍 Location: Bahria University, Lahore</p>
          <p>📞 Phone: +92 300 1234567</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;