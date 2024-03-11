import React from "react";
import { Card } from "react-bootstrap";
import "../style/Profilecard.css";


const Profilecard = ({
  imageSource,
  profileTitle,
  cardWidth,
  cardHeight,
}) => {
  const cardStyle = {
    width: cardWidth || "12rem", // Set the desired width or default to 100%
    height: cardHeight || "35%", // Set the desired height or default to auto
  };

  return (
    <Card className="profile-card mx-auto border-0" style={cardStyle}>
      <Card.Img
        variant="top"
        src={process.env.PUBLIC_URL + imageSource}
        className="profile-pic bg-primary"
      />
      <Card.Body className="profile-text-layout bg-primary">
        <Card.Title>{profileTitle}</Card.Title>
      </Card.Body>
    </Card>
  );
};

export default Profilecard;
