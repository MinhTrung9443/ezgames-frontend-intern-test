import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo flex items-center gap-sm">
            <div className="logo-icon footer-logo-icon">P</div>
            <span className="logo-text">Pages & Co.</span>
          </div>
          <p className="brand-desc">
            An independent bookshop for readers who like to take their time. Open since 1999.
          </p>
          <div className="social-links flex gap-sm">
            <a href="#" className="social-icon">In</a>
            <a href="#" className="social-icon">X</a>
            <a href="#" className="social-icon">f</a>
          </div>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">SHOP</h4>
          <ul>
            <li><a href="#">New arrivals</a></li>
            <li><a href="#">Bestsellers</a></li>
            <li><a href="#">Fiction</a></li>
            <li><a href="#">Children</a></li>
            <li><a href="#">Gift cards</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">ABOUT</h4>
          <ul>
            <li><a href="#">Our story</a></li>
            <li><a href="#">Events</a></li>
            <li><a href="#">Visit the shop</a></li>
            <li><a href="#">Journal</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">HELP</h4>
          <ul>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h4 className="footer-title">THE READING ROOM</h4>
          <p>One handpicked recommendation in your inbox each week.</p>
          <form className="newsletter-form flex gap-sm">
            <input type="email" placeholder="Email address" required />
            <button type="submit" className="btn-join">Join</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom container flex justify-between">
        <p>© 2024 Pages & Co. - Privacy - Terms</p>
        <p>Free Shipping on orders over $35</p>
      </div>
    </footer>
  );
};

export default Footer;
