import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import "../style/imageslide.css";

const ImageSlide = ({ pageText, pageTitle, pageSubtitle }) => {
  const hasListItems = /<li[^>]*>/.test(pageText); // Check if <li> tags are present
  const paddingBottom = hasListItems ? "20px" : "0";

  const addGapBetweenListItems = (text) => {
    return text.replace(
      /<li[^>]*>/g,
      '<div style="padding-bottom: 5px;"></div><li>'
    );
  };

  // State to track the current image index
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Image array (you can replace the src with actual paths)
  const images = [
    "images/soochi/For_Admin_1-removebg-preview.png",
    "images/soochi/For_Admin_2-removebg-preview.png",
    "images/soochi/For_Admin_3-removebg-preview.png",
    "images/soochi/For_Admin_4-removebg-preview.png",
    "images/soochi/For_Admin_5-removebg-preview.png",
    "images/soochi/For_Admin_6-removebg-preview.png"
  ];

  // Function to cycle images every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    // Clean up interval on component unmount
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <Container className={`li-spacing ${hasListItems ? "pb-1" : ""}`}>
      {/* Title and Subtitle */}
      <h5 className="pagetitlespacing">{pageTitle}</h5>
      {pageSubtitle && (
        <h6 className="pagesubtitlespacing">{pageSubtitle}</h6>
      )}

      {/* Image below Title and to the Left */}
      <div className="image-text-container" style={{ display: "flex", alignItems: "flex-start", marginBottom: "20px" }}>
        {/* Image on the Left */}
        <div className="image-container" style={{ marginRight: "20px" }}>
          <img
            src={images[currentImageIndex]}
            alt={`Image ${currentImageIndex + 1}`}
            className="carousel-image"
            style={{ width: "200px", height: "300px" }}
          />
        </div>

        {/* Text on the Right */}
        <div className="text-container" style={{ flex: 1 }}>
          <div
            dangerouslySetInnerHTML={{
              __html: addGapBetweenListItems(pageText),
            }}
            style={{ textAlign: "justify", paddingBottom: paddingBottom }}
          />
        </div>
      </div>
    </Container>
  );
};

export default ImageSlide;
