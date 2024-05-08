import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";
import "../style/Profile2BY2.css";

const Profile2BY2 = ({
  imageInfos,
  profileTitle,
  profileSubTitle1,
  profileSubTitle2,
  profileSubTitle3,
  profileSub1,
  profileSub2,
  imageWidth,
  imageHeight,
}) => {
  const totalImages = imageInfos.length;
  const isThreeImages = totalImages === 3;

  return (
    <>
      <Container className="district-event">
        {profileTitle && (
          <h2 className="fb-title font-weight-bold text-secondary">
            <b>{profileTitle}</b>
          </h2>
        )}

        <Row>
          {profileSubTitle1 && (
            <Col md={12} className="districtbox bg-primary">
              <h2 className="text-light m-0">
                <b> {profileSubTitle1}</b>
              </h2>
            </Col>
          )}

          {profileSubTitle2 && (
            <Col md={12} xs={6}>
              <h2 className="text-secondary">
                <b>{profileSubTitle2}</b>
              </h2>
            </Col>
          )}

          {profileSubTitle3 && (
            <Col md={12} xs={6}>
              <h3 className="text-secondary">
                <b>{profileSubTitle3}</b>
              </h3>
            </Col>
          )}

          {profileSub1 && (
            <Col md={6} xs={12}>
              <h4 className="text-secondary">
                <b>{profileSub1}</b>
              </h4>
            </Col>
          )}

          {profileSub2 && (
            <Col md={6} xs={12}>
              <h4 className="text-secondary">
                <b>{profileSub2}</b>
              </h4>
            </Col>
          )}
        </Row>

        <Row style={{ marginTop: "-40px" }}>
          {imageInfos.slice(0, 2).map((info, index) => (
            <Col key={index} md={6} xs={6} className="mb-3">
              <Profilecard
                imageSource={info.imageSource}
                profileTitle={`<div style="margin-top: 8px"><b>${info.profileTitle}</b></div>`}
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
          <Row className="cardmove-up">
            <Col xs={{ span: 6, offset: 3 }} className="text-center mb-3">
              <Profilecard
                imageSource={imageInfos[2].imageSource}
                profileTitle={`<div style="margin-top: 8px"><b>${imageInfos[2].profileTitle}</b></div>`}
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
          <Row className="cardmove-up">
            {imageInfos.slice(2).map((info, index) => (
              <Col
                key={index}
                md={6}
                xs={6}
                className="district-fourthimage mb-3"
              >
                <Profilecard
                  imageSource={info.imageSource}
                  profileTitle={`<div style="margin-top: 8px"><b>${info.profileTitle}</b></div>`}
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
