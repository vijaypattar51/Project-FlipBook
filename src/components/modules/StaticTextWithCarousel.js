import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';  // Ensure Bootstrap JS is loaded

const StaticTextWithCarousel = ({ title, paragraph, images }) => {
  return (
    <div className="container mt-4">
      <h5 className="text-primary">{title}</h5>
      <p className="text-center">{paragraph}</p>
      
      <div
        id="imageCarousel"
        className="carousel slide mt-3"
        data-bs-ride="carousel"   // This makes the carousel auto-slide
        data-bs-interval="3000"   // Set interval to 3 seconds
      >
        <div className="carousel-inner">
          {images.map((image, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? 'active' : ''}`}
            >
              <img src={image.src} className="d-block w-100" alt={image.alt} />
            </div>
          ))}
        </div>
      
      </div>
    </div>
  );
};

export default StaticTextWithCarousel;
