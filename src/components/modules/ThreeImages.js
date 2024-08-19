import React from 'react';
import '../style/ThreeImages.css';
import '../style/Mybook.css';



const ThreeImages = ({ images }) => {
  console.log(images);
  
  const renderImages = () => {
    return images.map((image, index) => {
      let className;
      if (index === 0) {
        className = 'Three-image-top';
      } else if (index === 1) {
        className = 'Three-image-middle';
      } else if (index === 2) {
        className = 'Three-image-bottom';
      } else if (index === 3) {
        className = 'Three-image-extra-top';
      } else if (index === 4) {
        className = 'Three-image-extra-middle rotated';
      } else {
        className = 'Three-image-extra-bottom';
      }

      return (
        <div key={index} className={`Three-image-wrapper ${index >= 3 ? 'Three-image-extra-wrapper' : ''}`}>
          <div className={className}>
            <img
              src={image.imagesrc}
              alt={image.alt || `Image ${index + 1}`}
              className="Three-image"
            />
            {image.text && <p className="Three-image-text">{image.text}</p>}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="Three-image-container">
      {renderImages()}
    </div>
  );
 
};

export default ThreeImages;
