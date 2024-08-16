import React from 'react';
import '../style/AnimatingSingleImage.css'; // Import the CSS file

const AnimatingSingleImage = ({ imagesrc, title, stickImages }) => {
  return (
    <div className="mirror-image-container">
      <div className="image-wrapper">
        <img className="original-image" src={imagesrc} alt={title} />
        <img className="mirrored-image" src={imagesrc} alt={`${title} mirrored`} />
      </div>
      <div className="AnimatingSize"> <h1 className="image-title">{title}</h1></div>
      <div className="stick-images-container">
        {stickImages.map((src, index) => (
          <img
            key={index}
            className={`stick-image stick-image-${index + 1}`}
            src={src}
            alt={`Stick ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatingSingleImage;
