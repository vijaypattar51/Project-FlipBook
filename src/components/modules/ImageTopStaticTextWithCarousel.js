import React from "react";
import { Carousel } from "react-bootstrap";
import "../style/ImageTopStaticTextWithCarousel.css"; // Custom styles

const ImageTopStaticTextWithCarousel = ({ title, paragraph, images }) => {
  return (
    <div className="container-top-carousel">
      <div className="text-top-content">
        <h1 className="title text-primary">{title}</h1>
        <p className="paragraph-top-carousel text-secondary">{paragraph}</p>
      </div>
      <Carousel className="carousel-top" interval={3000} indicators={false}>
        {images.map((image, index) => (
          <Carousel.Item key={index}>
            <img
              src={image.src}
              alt={image.alt}
              className="d-block w-100 carousel-top-image"
            />
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default ImageTopStaticTextWithCarousel;
