import React, { useState } from 'react';
import './LoginModal.css';

const LoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        onClose();
        setEmail('');
        setPassword('');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        {status === 'success' ? (
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <h3>Login Successful!</h3>
            <p>Welcome back to Pages & Co.</p>
          </div>
        ) : (
          <>
            <div className="modal-header flex items-center gap-sm">
              <div className="logo-icon modal-logo">P</div>
            </div>
            
            <h2 className="modal-title">Welcome back</h2>
            <p className="modal-desc">Sign in to access your bag, orders and wishlist.</p>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>EMAIL</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  placeholder="you@example.com" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>PASSWORD</label>
                <input 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  placeholder="••••••••" 
                  required 
                />
              </div>
              
              <button 
                type="submit" 
                className={`btn-primary ${status === 'loading' ? 'loading' : ''}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
            
            <p className="modal-footer-text">
              New here? <a href="#">Create an account</a>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginModal;
