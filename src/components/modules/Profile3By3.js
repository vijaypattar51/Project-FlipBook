import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";
import "../style/Profile2BY2.css";

const Profile3By3 = ({ imageInfos }) => {
  return (
    <>
      <div className="sample"></div>
      <Container className="imagePhoto">
        <h5 class="text-secondary">
          <b>ASSOCIATION COUNCIL MEMEBERS 2024-2025</b>
        </h5>
        <Row>
          {imageInfos.map((info, index) => (
            <Col key={index} md={4}>
              <Profilecard
                imageSource={info.imageSource}
                profileTitle={info.profileTitle}
                profileSubTitle={info.profileSubTitle}
                cardWidth={info.cardWidth}
                cardHeight={info.cardHeight}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default Profile3By3;
