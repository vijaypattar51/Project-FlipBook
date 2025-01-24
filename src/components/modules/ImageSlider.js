import React, { useState, useEffect } from "react";
import "../style/ImageSlider.css";

const ImageSlider = (props) => {
  const { pageText, pageTitle, footer } = props;

  const hasListItems = /<li[^>]*>/.test(pageText);
  const paddingBottom = hasListItems ? "20px" : "0";

  const addGapBetweenListItems = (text) => {
    return text.replace(
      /<li[^>]*>/g,
      '<li style="padding-bottom: 5px;">' // Apply gap directly to <li>
    );
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    "/images/soochi/addPoints.png",
    "/images/soochi/invoice.jpg",
    "/images/soochi/Login.png",
    "/images/soochi/soochi2.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Image change interval (5 seconds)

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div>
      <header className="soochipage07-header">
        <h5 className="page-title">{pageTitle}</h5>
      </header>
      <div className="page-container">
        <div
          className="page-text"
          dangerouslySetInnerHTML={{
            __html: addGapBetweenListItems(pageText),
          }}
          style={{ paddingBottom }}
        />
        <div className="image-slider">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Slide ${index + 1}`}
              className={`carousel-image ${currentImageIndex === index ? "active" : ""}`}
            />
          ))}
        </div>
      </div>
      {footer && (
        <footer>
          <p>{footer.text}</p>
          <ul>
            {footer.links.map((link, index) => (
              <li key={index}>
                <a href={link.href}>{link.text}</a>
              </li>
            ))}
          </ul>
        </footer>
      )}
    </div>
  );
};

ImageSlider.defaultProps = {
  footer: { text: "", links: [] },
};

export default ImageSlider;
