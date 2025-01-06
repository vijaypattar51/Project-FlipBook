import React, { useState, useEffect } from "react";
import "../style/ImageSlider.css";

const ImageSlider = (props) => {
  const { pageText, pageTitle, footer } = props;

  const hasListItems = /<li[^>]*>/.test(pageText);
  const paddingBottom = hasListItems ? "20px" : "0";

  const addGapBetweenListItems = (text) => {
    return text.replace(
      /<li[^>]*>/g,
      '<div style="padding-bottom: 5px;"></div><li>'
    );
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    "images/soochi/addPoints.png",
    "images/soochi/invoice.jpg",
    "images/soochi/Login.png",
    "images/soochi/soochi2.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [images.length]);

  const footerText = footer && footer.text ? footer.text : "SOOCHI";
const footerLinks = footer && footer.links ? footer.links : [];


  return React.createElement(
    "div",
    null,
    React.createElement(
      "header",
      { className: "soochipage07-header" },
      React.createElement("h2", { className: "page-title" }, pageTitle)
    ),
    React.createElement(
      "div",
      { className: "page-container" },
      React.createElement("div", {
        className: "page-text",
        dangerouslySetInnerHTML: {
          __html: addGapBetweenListItems(pageText),
        },
        style: { paddingBottom: paddingBottom },
      }),
      React.createElement(
        "div",
        { className: "image-slider" },
        React.createElement("img", {
          src: images[currentImageIndex],
          alt: `Slide ${currentImageIndex + 1}`,
          className: "carousel-image",
        })
      )
    ),
    React.createElement(
      "footer",
      { className: "soochi-footer" },
      React.createElement("p", null, footerText),
      React.createElement(
        "div",
        { className: "footer-links" },
        footerLinks.map((link, index) =>
          React.createElement(
            "a",
            { key: index, href: link.url },
            link.name
          )
        )
      )
    )
  );
};

ImageSlider.defaultProps = {
  footer: { text: "", links: [] },
};

export default ImageSlider;
