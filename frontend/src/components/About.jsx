import React from 'react';
import { aboutText } from '../mock';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content fade-in">
          <span className="about-label">OUR STORY</span>
          <h2 className="about-title">{aboutText.title}</h2>
          <p className="about-subtitle">{aboutText.subtitle}</p>
          <p className="about-description">{aboutText.description}</p>
          
          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years of Excellence</span>
            </div>
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Premium Quality</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;