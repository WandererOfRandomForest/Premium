import React from 'react';
import { storeInfo } from '../mock';
import { MapPin, Clock } from 'lucide-react';

const StoreLocation = () => {
  return (
    <section id="location" className="location">
      <div className="location-container">
        <div className="location-header">
          <span className="section-label">VISIT US</span>
          <h2 className="section-title">Our Store</h2>
          <p className="section-subtitle">
            Experience our premium fabrics in person
          </p>
        </div>

        <div className="location-content">
          <div className="location-info">
            <div className="info-card">
              <div className="info-icon">
                <MapPin size={24} />
              </div>
              <div className="info-text">
                <h3>Address</h3>
                <p>{storeInfo.address}</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <Clock size={24} />
              </div>
              <div className="info-text">
                <h3>Hours</h3>
                <p>{storeInfo.hours}</p>
              </div>
            </div>
          </div>

          <div className="map-container">
            <iframe
              title="Store Location"
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d${storeInfo.coordinates.lng}!3d${storeInfo.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40wrDA0JzAxLjgiTiA3M8KwNTknMzYuMiJX!5e0!3m2!1sen!2sus!4v1234567890`}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              className="map-iframe"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreLocation;