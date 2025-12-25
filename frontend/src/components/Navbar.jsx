import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-text">PREMIUM</span>
        </div>

        <div className="navbar-links desktop-only">
          <button onClick={() => scrollToSection('hero')} className="nav-link">Home</button>
          <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
          <button onClick={() => scrollToSection('categories')} className="nav-link">Collections</button>
          <button onClick={() => scrollToSection('location')} className="nav-link">Store</button>
          <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button onClick={() => scrollToSection('hero')} className="mobile-nav-link">Home</button>
        <button onClick={() => scrollToSection('about')} className="mobile-nav-link">About</button>
        <button onClick={() => scrollToSection('categories')} className="mobile-nav-link">Collections</button>
        <button onClick={() => scrollToSection('location')} className="mobile-nav-link">Store</button>
        <button onClick={() => scrollToSection('contact')} className="mobile-nav-link">Contact</button>
      </div>
    </nav>
  );
};

export default Navbar;