import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Profilecard from "./Profilecard";

const SingleImageProfile = () => {
  const imageSource1 = "/Images/Trish.jpg";
  const profileTitle1 = "Trish Douglas-Special Title 1";
  const cardWidth1 = "12rem";
  const cardHeight1 = "95%";
  return (
    <Container fluid className="p-0">
      <Row>
        <h5>Profile</h5>
        {/* First row */}
        <Col md={12}>
          <Profilecard
            imageSource={imageSource1}
            profileTitle={profileTitle1}
            cardWidth={cardWidth1}
            cardHeight={cardHeight1}
          />
        </Col>
      </Row>
      <Row className="no-gutters">
        <Col
          md={6}
          className="profile-text-container p-0"
          style={{ fontSize: "9px" }}
        >
          <div className="profile-text">
            <p>
              Trish Douglas, Club: Montrose, District: 1, Country: GB&I, Approx.
              members 11900. As a successful hotelier for over 30 years, I would
              describe myself as a people person with a caring attitude. My 34
              years membership of Inner Wheel have taught me how important these
              qualities are. I lead from the front yet firmly believe in
              teamwork in Inner Wheel as in business. Inner Wheel has given me
              many positive experiences, especially through my involvement in
              International Service - my absolute passion. I was delighted to be
              invited to join the Committee organizing the new IIW Covid 19
              Charity, had the honor of serving as your Vice President, I would
              use all this experience for the advancement of Inner Wheel.
            </p>
            <p>
              The unprecedented worldwide pandemic with its many restrictions
              has only served to underline how important our ideals of personal
              service are. Working together in friendship and with International
              Understanding we have, through the dedication, kindness and
              generosity of members proved that Together We Can. Indeed, our
              first virtual International Inner Wheel Convention demonstrated
              our commitment to Lead the Change, encouraging us to embrace the
              three-year social project for the empowerment of women and girls
              everywhere.
            </p>
            <p>Strong Women, Stronger World.</p>
            <p>
              In 1924, 27 forward-thinking, determined, dedicated ladies wishing
              to serve, were inspired to found our great organization. With that
              same determination, dedication, and ambition, I will be inspired
              to pick up the baton and move resolutely towards an inviting new
              century of Inner Wheel.
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default SingleImageProfile;
