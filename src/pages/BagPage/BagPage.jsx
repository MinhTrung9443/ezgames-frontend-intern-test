import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { books } from '../../data/books';
import './BagPage.css';

const BagPage = () => {
  // Mock cart state based on the provided image
  const [cartItems, setCartItems] = useState([
    {
      book: books.find(b => b.id === 1), // The Lighthouse Keeper
      quantity: 2
    }
  ]);

  const updateQuantity = (id, delta) => {
    setCartItems(items => items.map(item => {
      if (item.book.id === id) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.book.id !== id));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.book.price * item.quantity), 0);

  return (
    <main className="bag-page container section">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <span>Bag</span>
      </div>

      <h1 className="bag-title">Your bag</h1>

      <div className="bag-content">
        <div className="bag-left">
          {cartItems.length === 0 ? (
            <p>Your bag is empty.</p>
          ) : (
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.book.id} className="cart-item">
                  <div className="cart-item-info flex gap-md">
                    <div className="cart-item-cover" style={{ backgroundColor: item.book.coverColor }}></div>
                    <div className="cart-item-details">
                      <h3 className="cart-item-title">{item.book.title}</h3>
                      <p className="cart-item-author">{item.book.author}</p>
                      <button onClick={() => removeItem(item.book.id)} className="btn-remove">Remove</button>
                    </div>
                  </div>
                  
                  <div className="cart-item-controls flex items-center justify-between">
                    <div className="quantity-selector flex items-center">
                      <button onClick={() => updateQuantity(item.book.id, -1)} className="qty-btn">−</button>
                      <span className="qty-value">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.book.id, 1)} className="qty-btn">+</button>
                    </div>
                    <div className="cart-item-price">
                      ${(item.book.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bag-right">
          <div className="order-summary-box">
            <h2 className="summary-title">Order summary</h2>
            
            <div className="summary-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            
            <div className="summary-total-row">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            <button className="btn-primary w-full btn-checkout-final">Checkout</button>
            <p className="summary-footer-text">You'll be asked to sign in to complete your order</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default BagPage;
