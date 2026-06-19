import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { books } from '../../data/books';
import BookCard from '../../components/BookCard/BookCard';
import './ListPage.css';

const ListPage = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialGenre = searchParams.get('genre') || 'all';
  
  const [activeFilter, setActiveFilter] = useState(initialGenre);

  const filters = ['all', 'fiction', 'mystery', 'sci-fi', 'non-fiction', 'poetry', 'children', 'biography'];

  const filteredBooks = activeFilter === 'all' 
    ? books 
    : books.filter(b => b.genre?.toLowerCase() === activeFilter);

  return (
    <main className="listpage container section">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <span>Books</span>
      </div>

      <div className="list-header">
        <h1 className="list-title">All books</h1>
        <p className="list-subtitle">{filteredBooks.length} titles in the collection</p>
      </div>

      <div className="list-controls flex justify-between items-center">
        <div className="filters flex gap-sm">
          {filters.map(filter => (
            <button 
              key={filter}
              className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>
        
        <div className="sort-dropdown">
          <label>Sort by</label>
          <select>
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div className="grid list-grid">
        {filteredBooks.map(book => (
          <BookCard key={book.id} {...book} />
        ))}
      </div>
    </main>
  );
};

export default ListPage;
