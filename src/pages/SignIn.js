import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function SignIn() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login Successful! 🍦");
    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <span className="auth-icon">🍨</span>
        <h2 className="welcome-text">Welcome Back</h2>
        
        <form onSubmit={handleLogin}>
          <div className="input-field">
            <label>Email</label>
            <input type="email" placeholder="Enter email" required />
          </div>
          
          <div className="input-field">
            <label>Password</label>
            <input type="password" placeholder="Enter password" required />
          </div>
          
          <button type="submit" className="auth-btn">Login</button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Create account</Link>
        </p>
      </div>
    </div>
  );
}

export default SignIn;