import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProfileCardAddress from "./ProfileCardAddress";
import "../style/Profile3By3.css";

const Profile2By3 = ({ profileHeading, imageInfos }) => {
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
            <Col
              key={index}
              md={4}
              style={{ marginBottom: "10px", marginTop: "20px" }}
              xs={4}
            >
              <ProfileCardAddress
                imageSource={info.imageSource}
                district={`<div style="font-size: 8px;">${info.district}</div>`}
                profileTitle={`<div style="font-size: 10px; margin-top: -2px"><b>${info.profileTitle}</b></div>`}
                address={`<div style="font-size: 8px; margin-top: -2px">${info.address}</div>`}
                contactNo={`<div style="font-size: 8px;">${info.contactNo}</div>`}
                emailId={`<div style="font-size: 8px;">${info.emailId}</div>`}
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

export default Profile2By3;
