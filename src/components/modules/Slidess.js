import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import "../style/Slidess.css"; // Ensure styles are in place

// Slidess Component
const Slidess = ({ pageText, pageTitle, pageSubtitle }) => {
  // Check if there are <li> elements in pageText
  const hasListItems = /<li[^>]*>/.test(pageText); 
  const paddingBottom = hasListItems ? "20px" : "0";

  // Function to add a gap between list items
  const addGapBetweenListItems = (text) => {
    return text.replace(
      /<li[^>]*>/g,
      '<div style="padding-bottom: 5px;"></div><li>'
    );
  };

  // State to track the current image index
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Static array of images to cycle through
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

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <Container className={`li-spacing ${hasListItems ? "pb-1" : ""}`}>
      {/* Title and Subtitle */}
      <h5 className="pagetitlespacing">{pageTitle}</h5>
      {pageSubtitle && (
        <h6 className="pagesubtitlespacing">{pageSubtitle}</h6>
      )}

      {/* Image and Text Layout */}
      <div className="image-text-container" style={{ display: "flex", alignItems: "flex-start", marginBottom: "20px" }}>
        
        {/* Image on the Left */}
        <div className="image-container" style={{ marginRight: "20px" }}>
          <img
            src={images[currentImageIndex]}
            alt={`Image ${currentImageIndex + 1}`}
            className="c-image"
            style={{
              width: "200px",
              height: "300px",
              transition: "transform 0.5s ease-in-out", // Adding transition for smooth effect
            }}
          />
        </div>

        {/* Text on the Right */}
        <div className="text-container" style={{ flex: 1 }}>
          <div
            dangerouslySetInnerHTML={{
              __html: addGapBetweenListItems(pageText), // Inject the page text with added spacing between <li> elements
            }}
            style={{ textAlign: "justify", paddingBottom: paddingBottom }}
          />
        </div>
      </div>
    </Container>
  );
};

// Default props in case some are missing
Slidess.defaultProps = {
  pageText: "Not only can data entry be performed, but the admin or CEO or manager of the company can also access data simply by sending WhatsApp messages.",
  pageTitle: "What sets us apart",
  pageSubtitle: ""
};

export default Slidess;
