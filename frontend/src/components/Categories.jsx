import React, { useState } from 'react';
import { categories } from '../mock';

const Categories = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section id="categories" className="categories">
      <div className="categories-container">
        <div className="categories-header">
          <span className="section-label">COLLECTIONS</span>
          <h2 className="section-title">Discover Your Style</h2>
          <p className="section-subtitle">
            Explore our carefully curated collections of premium clothing
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`category-card ${hoveredCard === category.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredCard(category.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="category-image-wrapper">
                <img
                  src={category.image}
                  alt={category.name}
                  className="category-image"
                />
                <div className="category-overlay" />
              </div>
              <div className="category-content">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-description">{category.description}</p>
                <span className="category-price">{category.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;