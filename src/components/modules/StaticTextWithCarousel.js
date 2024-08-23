import React from "react";
import { Carousel } from "react-bootstrap";
import "../style/StaticTextWithCarousel.css";

const StaticTextWithCarousel = ({ title, paragraph, images }) => {
  return (
    <div className="container-bottom-carousel">
      <Carousel className="carousel-bottom" interval={3000} indicators={false}>
        {images.map((image, index) => (
          <Carousel.Item key={index}>
            <img
              src={image.src}
              alt={image.alt}
              className="d-block w-100 carousel-bottom-image "
            />
          </Carousel.Item>
        ))}
      </Carousel>
      <div className="text-bottom-content">
        <h1 className="title text-primary">{title}</h1>
        <p className="text-secondary">{paragraph}</p>
      </div>
    </div>
  );
};

export default StaticTextWithCarousel;
