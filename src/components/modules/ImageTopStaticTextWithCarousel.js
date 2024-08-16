import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';  // Ensure Bootstrap JS is loaded

const ImageTopStaticTextWithCarousel = ({ title, paragraph, images }) => {
  return (
    <div className="container mt-4">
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
              <img 
                src={image.src} 
                className="d-block w-100 img-fluid" 
                alt={image.alt} 
                style={{ maxHeight: '400px', objectFit: 'cover' }}  // Ensuring image responsiveness
              />
            </div>
          ))}
        </div>
      </div>
      <h5 className="text-primary mt-3">{title}</h5>
      <p className="text-center">{paragraph}</p>
    </div>
  );
};

export default ImageTopStaticTextWithCarousel;
