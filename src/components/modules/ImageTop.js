import React from 'react';
import '../style/ImageTop.css';
const ImageTop = ({ imagesrc, title, paragraph }) => {
  return (
   
    <div className="imagetopcontainer">
     {imagesrc && <img src={imagesrc} alt="Content-Image" className="img-fluid2"/>}
    {title && <h3 className= "text-primary" dangerouslySetInnerHTML={{ __html: title }} />}
    {paragraph && <p className="text-secondary" dangerouslySetInnerHTML={{ __html: paragraph }} />}
   
  </div>
  
  );
};
export default ImageTop;
