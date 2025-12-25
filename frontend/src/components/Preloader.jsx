import React, { useEffect, useState } from 'react';
import { heroImages } from '../mock';

const Preloader = ({ onLoadingComplete }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => onLoadingComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    // Rotate images during loading
    const imageInterval = setInterval(() => {
      setCurrentImage(prev => (prev + 1) % heroImages.length);
    }, 800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(imageInterval);
    };
  }, [onLoadingComplete]);

  return (
    <div className="preloader">
      <div className="preloader-content">
        <div className="preloader-image-container">
          {heroImages.map((img, index) => (
            <img
              key={img.id}
              src={img.url}
              alt={img.alt}
              className={`preloader-image ${index === currentImage ? 'active' : ''}`}
            />
          ))}
        </div>
        <div className="preloader-text">
          <h2>Crafting Elegance</h2>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;