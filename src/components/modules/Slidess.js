import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import "../style/Slidess.css"; // Ensure styles are in place

// Slidess Component
const Slidess = ({ pageText, pageTitle, pageSubtitle, images, subbgimg }) => {
  const hasListItems = /<li[^>]*>/.test(pageText);
  const paddingBottom = hasListItems ? "20px" : "0";

  // Function to add a gap between list items
  const addGapBetweenListItems = (text) => {
    return text.replace(
      /<li[^>]*>/g,
      '<div style="padding-bottom: 5px;"></div><li>'
    );
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Function to cycle images every 2 seconds
  useEffect(() => {
    if (images && images.length > 0) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 2000);

      // Cleanup interval on component unmount
      return () => clearInterval(interval);
    }
  }, [images]);

  return (
    <Container
      className={`li-spacing ${hasListItems ? "pb-1" : ""}`}
      style={{ backgroundImage: `url(${subbgimg})`, backgroundSize: "cover" }}
    >
      {/* Title and Subtitle */}
      <h5 className="pagetitlespacing">{pageTitle}</h5>
      {pageSubtitle && <h6 className="pagesubtitlespacing">{pageSubtitle}</h6>}

      {/* Image and Text Layout */}
      <div
        className="image-text-container"
        style={{
          display: "flex",
          alignItems: "center", // Center the items vertically
          justifyContent: "space-between", // Space between the image and text
          marginBottom: "20px",
        }}
      >
        {/* Image on the Left */}
        <div className="image-container" style={{ marginRight: "20px" }}>
          {images && images.length > 0 && (
            <img
              src={images[currentImageIndex]}
              alt={`Image ${currentImageIndex + 1}`}
              className="c-image"
              style={{
                width: "250px",
                height: "380px",
                transition: "transform 0.5s ease-in-out", // Adding transition for smooth effect
              }}
            />
          )}
        </div>

        {/* Text on the Right */}
        <div
          className="text-container"
          style={{ flex: 1, textAlign: "match-parent", paddingBottom: paddingBottom }}
        >
          <div
            className="page-text" // Add this class for the text styling
            dangerouslySetInnerHTML={{
              __html: addGapBetweenListItems(pageText),
            }}
          />
        </div>
      </div>
    </Container>
  );
};

Slidess.defaultProps = {
  pageText:
    "Not only can data entry be performed, but the admin or CEO or manager of the company can also access data simply by sending WhatsApp messages.",
  pageTitle: "What sets us apart",
  pageSubtitle: "",
  images: [],
  subbgimg: "",
};

export default Slidess;
