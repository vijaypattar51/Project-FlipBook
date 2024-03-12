import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";

const SingleImageProfile = ({ imageSource, profileTitle, profileText }) => {
  const cardWidth1 = "12rem";
  const cardHeight1 = "95%";

  return (
    <Container fluid className="p-0">
      <Row>
        <h3 className="profile-header"> Profile</h3>
        {/* First row */}
        <Col md={12}>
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
            {Array.isArray(profileText) ? (
              profileText.map((paragraph, index) => (
                <p
                  key={index}
                  style={{ marginBottom: "8px" }}
                  dangerouslySetInnerHTML={{ __html: paragraph }}
                />
              ))
            ) : (
              <p dangerouslySetInnerHTML={{ __html: profileText }} />
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default SingleImageProfile;
