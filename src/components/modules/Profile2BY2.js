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
  imageWidth,
  imageHeight,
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
            <Col md={6} xs={12}>
              <h5 style={{ fontSize: "small" }}>{profileSub1}</h5>
            </Col>
          )}

          {profileSub2 && (
            <Col md={6} xs={12}>
              <h4 style={{ fontSize: "small" }}>{profileSub2}</h4>
            </Col>
          )}
        </Row>

        <Row style={{ marginTop: "-10px" }}>
          {imageInfos.slice(0, 2).map((info, index) => (
            <Col key={index} md={6} xs={6} className="mb-3">
              <Profilecard
                imageSource={info.imageSource}
                profileTitle={`<div style="font-size: 10px; margin-top: 8px"><b>${info.profileTitle}</b></div>`}
                profileSubTitle={info.profileSubTitle}
                cardWidth={info.cardWidth}
                cardHeight={info.cardHeight}
                imageWidth={info.imageWidth}
                imageHeight={info.imageHeight}
              />
            </Col>
          ))}
        </Row>

        {isThreeImages && (
          <Row style={{ marginTop: "-10px" }}>
            <Col xs={{ span: 6, offset: 3 }} className="text-center mb-3">
              <Profilecard
                imageSource={imageInfos[2].imageSource}
                profileTitle={`<div style="font-size: 10px; margin-top: 8px"><b>${imageInfos[2].profileTitle}</b></div>`}
                profileSubTitle={imageInfos[2].profileSubTitle}
                cardWidth={imageInfos[2].cardWidth}
                cardHeight={imageInfos[2].cardHeight}
                imageWidth={imageInfos[2].imageWidth}
                imageHeight={imageInfos[2].imageHeight}
              />
            </Col>
          </Row>
        )}

        {!isThreeImages && (
          <Row style={{ marginTop: "-10px" }}>
            {imageInfos.slice(2).map((info, index) => (
              <Col
                key={index}
                md={6}
                xs={6}
                className=" district-fourthimage mb-3"
              >
                <Profilecard
                  imageSource={info.imageSource}
                  profileTitle={`<div style="font-size: 10px; margin-top: 8px"><b>${info.profileTitle}</b></div>`}
                  profileSubTitle={info.profileSubTitle}
                  cardWidth={info.cardWidth}
                  cardHeight={info.cardHeight}
                  imageWidth={info.imageWidth}
                  imageHeight={info.imageHeight}
                />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </>
  );
};

export default Profile2BY2;
