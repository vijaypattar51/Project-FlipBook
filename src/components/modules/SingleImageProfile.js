import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";

const SingleImageProfile = ({
  imageSource,
  profileTitle,
  profileText,
  pageHeader,
}) => {
  const cardWidth1 = "12rem";
  const cardHeight1 = "95%";
  return (
    <Container fluid className="p-0">
      <Row>
        <h3>{pageHeader}</h3>
        {/* First row */}
        <Col md={12} style={{ marginTop: "-20px" }}>
          <Profilecard
            imageSource={imageSource}
            profileTitle={profileTitle}
            cardWidth={cardWidth1}
            cardHeight={cardHeight1}
          />
        </Col>
      </Row>
      <Row className="no-gutters">
        <Col
          md={6}
          className="profile-text-container p-0"
          style={{ fontSize: "8px" }}
        >
          <div className="profile-text">
            <p dangerouslySetInnerHTML={{ __html: profileText }} />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default SingleImageProfile;
