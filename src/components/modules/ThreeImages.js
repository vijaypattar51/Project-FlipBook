import React from 'react';
import '../style/ThreeImages.css';
import '../style/Mybook.css';



const ThreeImages = ({ images }) => {
  console.log(images);
  
  const renderImages = () => {
    return images.map((image, index) => {
      let className;
      if (index === 0) {
        className = 'image-top';
      } else if (index === 1) {
        className = 'image-middle';
      } else if (index === 2) {
        className = 'image-bottom';
      } else if (index === 3) {
        className = 'image-extra-top';
      } else if (index === 4) {
        className = 'image-extra-middle rotated';
      } else {
        className = 'image-extra-bottom';
      }

      return (
        <div key={index} className={`image-wrapper ${index >= 3 ? 'image-extra-wrapper' : ''}`}>
          <div className={className}>
            <img
              src={image.imagesrc}
              alt={image.alt || `Image ${index + 1}`}
              className="image"
            />
            {image.text && <p className="image-text">{image.text}</p>}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="image-container">
      {renderImages()}
    </div>
  );
 
};

export default ThreeImages;
