import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";

const SingleImageProfile = ({
  imageSource,
  profileTitle,
  profileSubTitle,
  profileText,
  pageHeader,
}) => {
  const cardWidth1 = "14rem";
  const cardHeight1 = "98%";
  return (
    <Container fluid className="p-0">
      <Row className="singleprofile-pageheader">
        <h5 dangerouslySetInnerHTML={{ __html: pageHeader }} />
      </Row>
      <Row>
        {/* First row */}
        <Col md={12} style={{ marginTop: "-35px" }}>
          <Profilecard
            imageSource={imageSource}
            profileTitle={profileTitle}
            profileSubTitle={profileSubTitle}
            cardWidth={cardWidth1}
            cardHeight={cardHeight1}
          />
        </Col>
      </Row>
      {/* Second row */}
      <Row className="no-gutters">
        <Col
          md={6}
          className="profile-text-container p-0"
          style={{ marginLeft: "10px" }}
        >
          <div
            className="profile-text"
            dangerouslySetInnerHTML={{ __html: profileText }}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default SingleImageProfile;
