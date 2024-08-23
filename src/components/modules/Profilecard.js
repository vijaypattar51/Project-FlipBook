import React from "react";
import { Card } from "react-bootstrap";
import "../style/Profilecard.css";

const Profilecard = ({
  imageSource,
  pageHeading,
  profileTitle,
  profileSubTitle,
  cardWidth,
  cardHeight,
  imageWidth,
  imageHeight,
}) => {
  const cardStyle = {
    width: cardWidth || "12rem", // Set the desired width or default to 12rem
    height: cardHeight || "35%", // Set the desired height or default to 35%
  };

  const imageStyle = {
    width: imageWidth || "100px", // Set the desired width or default to 100px
    height: imageHeight || "100px", // Set the desired height or default to 100px
  };

  return (
    <>
      {pageHeading && (
        <h1 className="profile-heading">
          <b>{pageHeading}</b>
        </h1>
      )}
      <Card className="profile-card mx-auto border-0" style={cardStyle}>
        <Card.Img
          variant="top"
          src={imageSource}
          style={imageStyle}
          className="profile-pic bg-primary"
        />
        <Card.Body className="profile-text-layout bg-primary text-light">
          {profileTitle && (
            <Card.Title dangerouslySetInnerHTML={{ __html: profileTitle }} />
          )}
          {profileSubTitle && (
            <Card.Subtitle
              dangerouslySetInnerHTML={{ __html: profileSubTitle }}
            />
          )}
        </Card.Body>
      </Card>
    </>
  );
};

export default Profilecard;
