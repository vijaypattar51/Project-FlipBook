import React from 'react';
import '../style/ImageBottom.css'; 

const ImageBottom = ({ imagesrc, title, paragraph }) => {
  return (
    <div className="container mt-4">
      {title && <h3 className="mt-3 text-primary title-margin" dangerouslySetInnerHTML={{ __html: title }} />}
      {paragraph && <p className="text-center text-secondary" dangerouslySetInnerHTML={{ __html: paragraph }} />}
      {imagesrc && <img src={imagesrc} alt="Content-Image" className="img-fluid border border-primary rounded-custom border-custom image-margin" />}
    </div>
  );
};

export default ImageBottom;
