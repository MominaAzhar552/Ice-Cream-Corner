import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function SignUp() {
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();
    alert("Account Created Successfully! 🎉");
    navigate('/signin');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <span className="auth-icon">🍦</span>
        <h2 className="welcome-text">Join Us</h2>
        
        <form onSubmit={handleSignUp}>
          <div className="input-field">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>

          <div className="input-field">
            <label>Email</label>
            <input type="email" placeholder="Enter email" required />
          </div>
          
          <div className="input-field">
            <label>Password</label>
            <input type="password" placeholder="Create password" required />
          </div>
          
          <button type="submit" className="auth-btn">Sign Up</button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/signin">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;