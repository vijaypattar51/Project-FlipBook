import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProfileCardAddress from "./ProfileCardAddress";

const Profile3By3 = ({ profileHeading, imageInfos }) => {
  return (
    <>
      <Container className="imagePhoto">
        {profileHeading && (
          <h5>
            <b>{profileHeading}</b>
          </h5>
        )}
        <Row style={{ fontSize: "4px" }}>
          {imageInfos.map((info, index) => (
            <Col key={index} md={4} style={{ marginBottom: "10px" }} xs={4}>
              <ProfileCardAddress
                imageSource={info.imageSource}
                district={info.district}
                profileTitle={`<div style="font-size: 6px; margin-top: -15px"><b>${info.profileTitle}</b></div>`}
                address={`<div style="font-size: 4px; margin-top: -8px">${info.address}</div>`}
                contactNo={info.contactNo}
                emailId={info.emailId}
                cardWidth={info.cardWidth}
                cardHeight={info.cardHeight}
                imageWidth={info.imageWidth}
                imageHeight={info.imageHeight}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default Profile3By3;
