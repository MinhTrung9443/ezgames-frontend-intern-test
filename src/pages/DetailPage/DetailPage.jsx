import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { books } from '../../data/books';
import BookCard from '../../components/BookCard/BookCard';
import './DetailPage.css';

const DetailPage = () => {
  const { id } = useParams();
  const book = books.find(b => b.id === parseInt(id));

  // If book not found, show a simple message
  if (!book) {
    return <div className="container section">Book not found</div>;
  }

  // Get some related books for "You may also like"
  const relatedBooks = books.filter(b => b.id !== book.id).slice(0, 4);

  return (
    <main className="detail-page container section">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/books">Books</Link> / <span>{book.title}</span>
      </div>

      <div className="detail-content">
        <div className="detail-left">
          <div className="detail-cover" style={{ backgroundColor: book.coverColor }}>
            <div className="cover-text">
              <h1>{book.title}</h1>
              <p>{book.author}</p>
            </div>
          </div>
        </div>

        <div className="detail-right">
          {book.genre && <span className="detail-genre-tag">{book.genre.toUpperCase()}</span>}
          <h1 className="detail-title">{book.title}</h1>
          <p className="detail-author">by {book.author}</p>
          
          <div className="detail-rating-meta">
            <span>★ {book.rating}</span>
            <span className="dot-separator">•</span>
            <span>{book.pages || 300} pages</span>
            <span className="dot-separator">•</span>
            <span>{book.published || '2023'}</span>
          </div>

          <div className="detail-price-box">
            <span className="detail-price">${book.price.toFixed(2)}</span>
            {book.originalPrice && (
              <span className="detail-original-price">${book.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <div className="detail-description">
            <p>
              A widowed keeper and a runaway girl share a winter on a remote island, learning what it means to keep a light burning for someone else. 
              {/* Using a static generic description for mock purposes since we don't have full descriptions in data yet */}
            </p>
          </div>

          <div className="detail-actions flex gap-sm">
            <button className="btn-primary">Add to bag — ${book.price.toFixed(2)}</button>
            <button className="btn-outline btn-wishlist">♡ Wishlist</button>
            <Link to="/bag" className="btn-outline btn-checkout">Checkout</Link>
          </div>

          <div className="detail-metadata">
            <div className="meta-item">
              <span className="meta-label">FORMAT</span>
              <span className="meta-value">{book.format || 'Paperback'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">PAGES</span>
              <span className="meta-value">{book.pages || 312}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">PUBLISHED</span>
              <span className="meta-value">{book.published || '2023'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">PUBLISHER</span>
              <span className="meta-value">{book.publisher || 'Harbor & Vale'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">LANGUAGE</span>
              <span className="meta-value">{book.language || 'English'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">ISBN</span>
              <span className="meta-value">{book.isbn || '978-1-23456-001-2'}</span>
            </div>
          </div>
        </div>
      </div>

      <section className="related-section">
        <h2 className="related-title">You may also like</h2>
        <div className="marquee-container">
          <div className="marquee-track">
            {relatedBooks.map(b => (
              <div className="marquee-item" key={`group1-${b.id}`}>
                <BookCard {...b} />
              </div>
            ))}
            {/* Duplicated for continuous effect */}
            {relatedBooks.map(b => (
              <div className="marquee-item" key={`group2-${b.id}`}>
                <BookCard {...b} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default DetailPage;
