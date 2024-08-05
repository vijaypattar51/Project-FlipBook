import React from 'react';
import '../style/ImageByText.css'; 


const ImageByText = ({ imagesrc, title, paragraph }) => {
  return (
    <div className="container mt-4">
    {imagesrc && <img src={imagesrc} alt="Content Image" className="img-fluid border border-primary rounded-custom border-custom" />}
    {title && <h1 className="mt-3 text-primary" dangerouslySetInnerHTML={{ __html: title }} />}
    {paragraph && <p className="text-center" dangerouslySetInnerHTML={{ __html: paragraph }} />}
  </div>
  );
};

export default ImageByText;
