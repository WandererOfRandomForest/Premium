import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">PREMIUM</h3>
            <p className="footer-description">
              Crafting timeless elegance through premium fabrics and exceptional design.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#categories">Collections</a></li>
              <li><a href="#location">Store</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li>Ethnic Wear</li>
              <li>Casual Wear</li>
              <li>Formal Wear</li>
              <li>Custom Tailoring</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Customer Care</h4>
            <ul className="footer-links">
              <li>Shipping Info</li>
              <li>Returns</li>
              <li>Size Guide</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Premium Fabrics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;