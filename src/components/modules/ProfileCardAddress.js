import React from "react";
import { Card, Container, Row, Col } from "react-bootstrap";
import "../style/ProfileCardAddress.css";

const ProfileCardAddress = ({
  imageSource,
  profileTitle,
  district,
  address,
  contactNo,
  emailId,
  cardWidth,
  cardHeight,
  pageHeader,
  pageSubHeader,
  imageWidth,
  imageHeight,
}) => {
  const cardStyle = {
    width: cardWidth || "10rem",
    height: cardHeight || "45%",

    imageWidth: imageWidth || "80px",
    imageHeight: imageHeight || "80px",
  };

  // Function to create HTML content with dangerouslySetInnerHTML
  const createMarkup = (content) => (content ? { __html: content } : null);

  return (
    <Container>
      {pageHeader && (
        <h5>
          <b>{pageHeader}</b>
        </h5>
      )}
      {pageSubHeader && <h6 className="mb-0">{pageSubHeader}</h6>}
      <Row>
        <Col>
          <Card
            className="custom-profile-card mx-auto border-0"
            style={cardStyle}
          >
            <Card.Img
              variant="top"
              src={process.env.PUBLIC_URL + imageSource}
              className="custom-profile-pic bg-primary"
              style={{
                width: cardStyle.imageWidth,
                height: cardStyle.imageHeight,
              }}
              alt="Profile Image"
            />
            <Card.Body className="custom-profile-text-layout bg-primary text-light">
              {profileTitle && (
                <Card.Title
                  dangerouslySetInnerHTML={createMarkup(profileTitle)}
                  className="mb-0"
                />
              )}
              {address && (
                <Card.Text
                  dangerouslySetInnerHTML={createMarkup(address)}
                  className="mb-0"
                />
              )}
              {district && (
                <Card.Text
                  dangerouslySetInnerHTML={createMarkup(district)}
                  className="mb-0"
                />
              )}
              {contactNo && (
                <Card.Text
                  dangerouslySetInnerHTML={createMarkup(contactNo)}
                  className="mb-0"
                />
              )}
              {emailId && (
                <Card.Text
                  dangerouslySetInnerHTML={createMarkup(emailId)}
                  className="mb-0"
                />
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProfileCardAddress;
