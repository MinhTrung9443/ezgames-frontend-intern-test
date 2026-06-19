import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import BookCard from '../../components/BookCard/BookCard';
import { books, genres } from '../../data/books';
import './HomePage.css';

const newArrivals = books.filter(b => b.isNew);
const editorsPicks = books.filter(b => [1, 8, 5, 9, 4].includes(b.id)); // Just pick some for featured

const HomePage = () => {
  const carouselRef = useRef(null);

  useEffect(() => {
    let animationId;
    let scrollPos = 0;
    
    const scroll = () => {
      if (carouselRef.current) {
        scrollPos -= 0.5; // Speed of scroll
        // Reset position to create infinite loop effect
        // Assuming we duplicate the content in CSS/HTML for a true infinite loop
        // For now, just a simple back and forth or reset
        carouselRef.current.style.transform = `translateX(${scrollPos}px)`;
        
        // Very basic reset
        if (Math.abs(scrollPos) > 1000) {
          scrollPos = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <main className="homepage">
      {/* 1. Staff Favourites Carousel */}
      <section className="section container">
        <div className="carousel-wrapper">
          <div className="carousel-track" ref={carouselRef}>
            {/* Duplicating the item for continuous effect */}
            {[...Array(3)].map((_, i) => (
              <div className="carousel-inner" key={i}>
                <div className="carousel-content">
                  <p className="section-subtitle" style={{color: 'white'}}>STAFF FAVOURITES</p>
                  <h2 className="carousel-title">The shelves we keep coming back to</h2>
                  <p className="carousel-desc">
                    Our booksellers pick the titles they can't stop pressing into customers' hands.
                  </p>
                  <button className="btn-secondary mt-sm">Browse bestsellers</button>
                </div>
              </div>
            ))}
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn prev-btn">‹</button>
            <button className="carousel-btn next-btn">›</button>
          </div>
          <div className="carousel-dots">
            <span className="dot"></span>
            <span className="dot active"></span>
            <span className="dot"></span>
          </div>
        </div>
      </section>

      {/* 2. Browse by Genre (Find your shelf) */}
      <section className="section container">
        <p className="section-subtitle">FIND YOUR SHELF</p>
        <div className="section-title">
          <h2>Browse by genre</h2>
        </div>
        <div className="grid grid-cols-6 gap-sm genre-grid">
          {genres.map(genre => (
            <div key={genre.id} className="genre-card" style={{ backgroundColor: genre.color }}>
              <h3>{genre.name}</h3>
              <p>{genre.count} titles</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Editor's Picks */}
      <section className="section container">
        <p className="section-subtitle">EDITOR'S PICKS</p>
        <div className="section-title">
          <h2>Featured this month</h2>
          <a href="#">View all →</a>
        </div>
        <div className="featured-scroll">
          {editorsPicks.map(book => (
            <div key={book.id} className="featured-item">
              <BookCard {...book} />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Promo Banner (The Reading Room) */}
      <section className="section container">
        <div className="promo-banner flex items-center justify-between">
          <div className="promo-content">
            <p className="section-subtitle" style={{color: 'white'}}>THE READING ROOM</p>
            <h2 className="promo-title">Free shipping on every order over $35</h2>
            <p className="promo-desc">Plus 15% off your first month and a weekly recommendation picked just for you.</p>
          </div>
          <button className="btn-secondary">Join free</button>
        </div>
      </section>

      {/* 5. Bestsellers (Most Loved) */}
      <section className="section container">
        <p className="section-subtitle">MOST LOVED</p>
        <div className="section-title">
          <h2>Bestsellers</h2>
          <a href="#">View all →</a>
        </div>
        <div className="grid grid-cols-4 gap-md">
          {editorsPicks.slice(0,4).map(book => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      </section>

      {/* 6. New Arrivals (Hot off the press) */}
      <section className="section container pb-xl">
        <p className="section-subtitle">HOT OFF THE PRESS</p>
        <div className="section-title">
          <h2>New arrivals</h2>
          <a href="#">View all →</a>
        </div>
        <div className="grid grid-cols-4 gap-md">
          {newArrivals.map(book => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
