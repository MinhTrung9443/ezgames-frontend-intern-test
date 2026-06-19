import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage/HomePage';
import ListPage from './pages/ListPage/ListPage';
import DetailPage from './pages/DetailPage/DetailPage';
import BagPage from './pages/BagPage/BagPage';
import LoginModal from './components/Modal/LoginModal';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="app">
      <ScrollToTop />
      <Navbar onSignInClick={() => setIsLoginModalOpen(true)} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books" element={<ListPage />} />
        <Route path="/books/:id" element={<DetailPage />} />
        <Route path="/bag" element={<BagPage />} />
      </Routes>
      <Footer />
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>
  );
}

export default App;
