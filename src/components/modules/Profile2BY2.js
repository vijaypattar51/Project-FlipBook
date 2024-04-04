import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";
import "../style/Profile2BY2.css";

const Profile2BY2 = ({
  imageInfos,
  profileTitle,
  profileSubTitle1,
  profileSubTitle2,
  profileSub1,
  profileSub2,
}) => {
  const totalImages = imageInfos.length;
  const isThreeImages = totalImages === 3;

  return (
    <>
      <div className="sample"></div>
      <Container className="imagePhoto">
        {profileTitle && (
          <h3 className="fb-title font-weight-bold text-primary">
            {profileTitle}
          </h3>
        )}

        <Row>
          {profileSubTitle1 && (
            <Col md={12}>
              <h2
                className="font-weight-bold text-secondary bg-primary"
                style={{ fontSize: "20px", display: "inline-block" }}
              >
                {profileSubTitle1}
              </h2>
            </Col>
          )}

          {profileSubTitle2 && (
            <Col md={12}>
              <h2
                className="font-weight-bold text-secondary"
                style={{ fontSize: "small" }}
              >
                {profileSubTitle2}
              </h2>
            </Col>
          )}

          {profileSub1 && (
            <Col md={6}>
              <h5 style={{ fontSize: "small" }}>{profileSub1}</h5>
            </Col>
          )}

          {profileSub2 && (
            <Col md={6}>
              <h4 style={{ fontSize: "small" }}>{profileSub2}</h4>
            </Col>
          )}
        </Row>

        <Row style={{ marginTop: "-.1" }}>
          {imageInfos.slice(0, 2).map((info, index) => (
            <Col key={index} md={6}>
              <Profilecard
                imageSource={info.imageSource}
                profileTitle={info.profileTitle}
                cardWidth={info.cardWidth}
                cardHeight={info.cardHeight}
              />
            </Col>
          ))}
        </Row>

        {!isThreeImages && (
          <Row style={{ marginTop: "-.1" }}>
            {imageInfos.slice(2).map((info, index) => (
              <Col key={index} md={6}>
                <Profilecard
                  imageSource={info.imageSource}
                  profileTitle={info.profileTitle}
                  cardWidth={info.cardWidth}
                  cardHeight={info.cardHeight}
                />
              </Col>
            ))}
          </Row>
        )}

        {isThreeImages && (
          <Row style={{ marginTop: "-.1" }}>
            <Col md={{ span: 6, offset: 3 }}>
              <Profilecard
                imageSource={imageInfos[2].imageSource}
                profileTitle={imageInfos[2].profileTitle}
                cardWidth={imageInfos[2].cardWidth}
                cardHeight={imageInfos[2].cardHeight}
              />
            </Col>
          </Row>
        )}
      </Container>
    </>
  );
};

export default Profile2BY2;
