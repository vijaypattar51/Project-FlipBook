import React from 'react';
import '../style/ImageByText.css'; 


const ImageBottom = ({ imagesrc, title, paragraph }) => {
  return (
   
    <div className="container mt-4">
    {title && <h5 className="mt-3 text-primary" dangerouslySetInnerHTML={{ __html: title }} />}
    {paragraph && <p className="text-center" dangerouslySetInnerHTML={{ __html: paragraph }} />}
    {imagesrc && <img src={imagesrc} alt="Content-Image" className="img-fluid border border-primary rounded-custom border-custom" />}
  </div>
  
  );
};
export default ImageBottom;
