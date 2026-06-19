import React from 'react';
import { Link } from 'react-router-dom';
import './BookCard.css';

const BookCard = ({ id, coverColor, title, author, price, originalPrice, rating, isNew, isBestseller }) => {
  return (
    <Link to={`/books/${id}`} className="book-card">
      <div className="book-cover" style={{ backgroundColor: coverColor }}>
        {isNew && <span className="tag new-tag">NEW</span>}
        {isBestseller && <span className="tag bestseller-tag">BESTSELLER</span>}
        <div className="book-cover-text">
          <h3 className="cover-title">{title}</h3>
          <p className="cover-author">{author}</p>
        </div>
      </div>
      
      <div className="book-info">
        <h4 className="book-title">{title}</h4>
        <p className="book-author">{author}</p>
        
        <div className="book-meta flex justify-between items-center">
          <div className="book-price">
            <span className="current-price">${price.toFixed(2)}</span>
            {originalPrice && <span className="original-price">${originalPrice.toFixed(2)}</span>}
          </div>
          <div className="book-rating flex items-center">
            <span className="star">★</span>
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
