import React from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import "../style/ProfileOneimagetext.css";
const Profileoneimage = () => {
  return (
    <Container>
      <Row>
        <h1 className="text-center">
          <span className="highlight">Profile </span>
        </h1>
        <Col md={6}>
          <Card style={{ width: "20px", height: "20px" }}>
            <Card.Img
              variant="left"
              src="/images/innerwheel/Trish.jpg"
              alt="Card Image"
            />
          </Card>
        </Col>
        <Col md={6}>
          <Card style={{ width: "350px", height: "400px", fontSize: "10px" }}>
            <Card.Body>
              <Card.Title>Trish Douglas</Card.Title>
              <Card.Text>
                <p>GB & I </p>
                <p>IIW President</p>
                <p>2023-24</p>
              </Card.Text>
            </Card.Body>
            <div className="bg-secondary text-light">
              Trish Douglas, Club: Montrose, District: 1, Country: GB&I, Approx.
              members 11900. As 3 successful hotelier for aver 30 years, I would
              describe myself as 2 people person with a caring attitude. My 34
              years membership of Inner Wheel have taught me how important these
              qualities are. I lead from the front yet firmly believe in
              teamwork in Inner Wheel as in business. Inner Wheel has given me
              many positive experiences, especially through my Involvement in
              International Service - my absolute passion. I was delighted to be
              invited to join the Committee organizing the new IIW Covid 19
              Charity, had the honor of serving as your Vice President, I would
              use all this experience for the advancement of Inner Wheel.
              <p>
                The unprecedented worldwide pandemic with its many restrictions
                has. only served to underline how important our ideals of
                personal service are. Working together in friendship and with
                International Understanding we have, through the dedication,
                kindness and generosity of members proved that Together We Can.
                Indeed, our first virtual International Inner Wheel Convention
                demonstrated our commitment to Lead the Change, encouraging us
                to embrace the three-year social project for the empowerment of
                women and girls everywhere.
              </p>
              <p>Strong Women, Stronger World.</p>
              <p>
                In 1924, 27 forward thinking, determined, dedicated ladies
                wishing to serve, were inspired to found our great organization.
                With that same deter-amination, dedication and ambition | will
                be inspired to pick up the baton and move resolutely towards an
                inviting new century of Inner Wheel.
              </p>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profileoneimage;
