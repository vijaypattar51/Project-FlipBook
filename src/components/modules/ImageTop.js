import React from 'react';
import '../style/ImageTop.css';
const ImageTop = ({ imagesrc, title, paragraph }) => {
  return (
   
    <div className="container">
     {imagesrc && <img src={imagesrc} alt="Content-Image" className="img-fluid"/>}
    {title && <h2 className= "text-primary" dangerouslySetInnerHTML={{ __html: title }} />}
    {paragraph && <p className="text-center" dangerouslySetInnerHTML={{ __html: paragraph }} />}
   
  </div>
  
  );
};
export default ImageTop;
