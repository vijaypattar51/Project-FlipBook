import React from 'react';
import '../style/AnimatingDoubleImage.css'; // Make sure you create this CSS file

const AnimatingDoubleImage = ({ images }) => {
  return (
    <div className="animatingDoubleImage-image-gallery">
      {images && images.length > 0 ? (
        images.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className={`gallery-image ${image.customClass}`}
          />
        ))
      ) : (
        <p>No images available</p>
      )}
    </div>
  );
};

export default AnimatingDoubleImage;
