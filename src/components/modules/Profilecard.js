import React from "react";
import { Card } from "react-bootstrap";
import "../style/Profilecard.css";

const Profilecard = ({
  imageSource,
  profileTitle,
  profileSubTitle,
  cardWidth,
  cardHeight,
}) => {
  const cardStyle = {
    width: cardWidth || "12rem", // Set the desired width or default to 12rem
    height: cardHeight || "35%", // Set the desired height or default to 35%
  };

  return (
    <Card className="profile-card mx-auto border-0" style={cardStyle}>
      <Card.Img
        variant="top"
        src={process.env.PUBLIC_URL + imageSource}
        className="profile-pic bg-primary"
      />
      <Card.Body className="profile-text-layout bg-primary">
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
  );
};

export default Profilecard;
