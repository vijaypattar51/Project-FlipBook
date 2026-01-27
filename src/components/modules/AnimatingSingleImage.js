import React from 'react';
import '../style/AnimatingSingleImage.css'; // Import the CSS file

const AnimatingSingleImage = ({ imagesrc, title, stickImages }) => {
  const mirroredImageHTML = `<img class="animatingSingleImage-mirrored-image" src="${imagesrc}" alt="${title} mirrored" />`;

  return (
    <div className="animatingSingleImage-mirror-image-container">
      <div className="animatingSingleImage-image-wrapper">
        <img className="animatingSingleImage-original-image" src={imagesrc} alt={title} />
        <div dangerouslySetInnerHTML={{ __html: mirroredImageHTML }} />
      </div>
      <div className="animatingSingleImage-AnimatingSize">
        <h1 className="animatingSingleImage-image-title">{title}</h1>
      </div>

      {/* Conditionally render the stick images only if stickImages is defined and not empty */}
      {stickImages && stickImages.length > 0 && (
        <div className="animatingSingleImage-stick-images-container">
          {stickImages.map((src, index) => (
            <img
              key={index}
              className={`stick-image stick-image-${index + 1}`}
              src={src}
              alt={`Stick ${index + 1}`}
            />
            
          ))}
        </div>
      )}
    </div>
  );
};

export default AnimatingSingleImage;
