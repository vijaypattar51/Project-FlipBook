import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";
import ProfileCardAddress from "./ProfileCardAddress";

const OnebyFourProfile = ({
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
  profileSubTitle,
  profileData = [], // Ensure profileData is defined and initialized as an array
}) => {
  const cardWidth1 = "10rem";
  const cardHeight1 = "45%";

  return (
    <Container fluid className="p-0">
      <Row>
        <h5 dangerouslySetInnerHTML={{ __html: pageHeader }} />
        <h6 dangerouslySetInnerHTML={{ __html: pageSubHeader }} />
      </Row>
      <Row>
        {/* First row */}
        <Col md={12} style={{ marginTop: "10px" }}>
          <ProfileCardAddress
            imageSource={imageSource}
            profileTitle={profileTitle}
            district={district}
            address={address}
            contactNo={contactNo}
            emailId={emailId}
            cardWidth={cardWidth}
            cardHeight={cardHeight}
          />
        </Col>
      </Row>
      {/* Second row */}
      <Row className="four-profilecards">
        {Array.isArray(profileData) && profileData.length > 0 ? ( // Check if profileData is an array and not empty
          profileData.map((profile, index) => (
            <Col key={index} md={3} style={{ marginTop: "5px" }} xs={3}>
              <Profilecard
                imageSource={profile.imageSource}
                profileTitle={profile.profileTitle}
                profileSubTitle={`<div style="font-size: 6px;">${profile.profileSubTitle}</div>`}
                cardWidth={profile.cardWidth}
                cardHeight={profile.cardHeight}
                imageWidth={profile.imageWidth}
                imageHeight={profile.imageHeight}
              />
            </Col>
          ))
        ) : (
          <p>No profile data available</p> // Render a message if profileData is empty or not an array
        )}
      </Row>
    </Container>
  );
};

export default OnebyFourProfile;
