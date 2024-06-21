import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProfileCardAddress from "./ProfileCardAddress";
import "../style/Profile3By3.css";

const Profile3By3 = ({ profileHeading, imageInfos }) => {
  return (
    <>
      <Container>
        {profileHeading && (
          <h5 className="distchair">
            <b>{profileHeading}</b>
          </h5>
        )}
        <Row style={{ fontSize: "6px" }}>
          {imageInfos.map((info, index) => (
            <Col key={index} md={4} style={{ marginBottom: "15px" }} xs={4}>
              <ProfileCardAddress
                imageSource={info.imageSource}
                district={`<div style="font-size: 6px;">${info.district}</div>`}
                profileTitle={`<div style="font-size: 8px; margin-top: -10px"><b>${info.profileTitle}</b></div>`}
                address={`<div style="font-size: 6px; margin-top: -2px">${info.address}</div>`}
                contactNo={`<div style="font-size: 8px;"><b>${info.contactNo}</b></div>`}
                emailId={`<div style="font-size: 8px;"><b>${info.emailId}</b></div>`}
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
