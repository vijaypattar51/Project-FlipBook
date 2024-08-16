import React from 'react';
import '../style/ImageByText.css'; 


const ImageByText = ({ imagesrc, title, paragraph }) => {
  return (
    <div className="imagebytext-container mt-4">
    {imagesrc && <img src={imagesrc} alt="Content Image" className="imagebytext-img-fluid border border-primary rounded-custom border-custom" />}
    {title && <h5 className="mt-3 text-primary" dangerouslySetInnerHTML={{ __html: title }} />}
    {paragraph && <p className="imagebytext-text-center" dangerouslySetInnerHTML={{ __html: paragraph }} />}
  </div>
  );
};
export default ImageByText;
