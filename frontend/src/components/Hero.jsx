import React, { useState, useEffect } from 'react';
import { heroImages } from '../mock';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scrollToCategories = () => {
    const element = document.getElementById('categories');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        {heroImages.map((img, index) => (
          <div
            key={img.id}
            className={`hero-image ${index === currentImage ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img.url})` }}
          />
        ))}
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          Woven for Those
          <br />
          Who Wear Stories
        </h1>
        <p className="hero-subtitle">
          Premium fabrics, timeless designs, extraordinary craftsmanship
        </p>
        <button className="hero-cta" onClick={scrollToCategories}>
          Explore Collections
        </button>

        <div className="hero-indicators">
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentImage ? 'active' : ''}`}
              onClick={() => setCurrentImage(index)}
            />
          ))}
        </div>
      </div>

      <button className="scroll-indicator" onClick={scrollToCategories}>
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;