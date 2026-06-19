import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ onSignInClick }) => {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="container flex items-center justify-between navbar-inner">
        <div className="flex items-center gap-xl">
          <Link to="/" className="logo flex items-center gap-sm">
            <div className="logo-icon">P</div>
            <span className="logo-text">Pages & Co.</span>
          </Link>
          
          <nav className="nav-links">
            <ul className="flex gap-md">
              <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
              <li><Link to="/books" className={location.pathname === '/books' ? 'active' : ''}>Shop All</Link></li>
              <li><Link to="/books?genre=fiction">Fiction</Link></li>
              <li><Link to="/books?genre=mystery">Mystery</Link></li>
              <li><Link to="/books?genre=children">Children</Link></li>
              <li><Link to="/books?genre=poetry">Poetry</Link></li>
            </ul>
          </nav>
        </div>

        <div className="nav-actions flex items-center gap-md">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search titles, authors..." className="search-input" />
          </div>
          <button className="btn-signin" onClick={onSignInClick}>Sign In</button>
          <Link to="/bag" className="btn-bag flex items-center gap-sm">
            Bag
            <span className="bag-badge">2</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
