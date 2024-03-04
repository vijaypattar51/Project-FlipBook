import React from "react";
import { Row, Col, Card, Image, Container } from "react-bootstrap";

const Page1 = () => {
  return (
    <Container fluid>
      <Row className="my-5">
        <Col xs={12} md={6} className="text-center text-md-start">
          <Image
            src="https://example.com/path/to/profile-image.jpg"
            roundedCircle
            className="mb-3"
            style={{ width: "200px", height: "200px" }}
          />
          <h1>Trish Douglas</h1>
          <p>GB & I IIW President 2023-24</p>
          <p>
            Club : Montrose , District : 1 , Country : GB & I , Approx . members
            11900.
          </p>
          <p>
            As 3 successful hotelier for aver 30 years , I would describe myself
            as 2 people person with a caring attitude .
          </p>
          <p>
            My 34 years membership of Inner Wheel have taught me how important
            these qualities are .
          </p>
          <p>
            I lead from the front yet firmly believe in teamwork in Inner Wheel
            as in business .
          </p>
          <p>
            Inner Wheel has given me many positive experiences , especially
            through my Involvement in International Service - my absolute
            passion .
          </p>
          <p>
            I was delighted to be invited to join the Committee organizing the
            new IIW Covid 19 Charity , had the honor of serving as your Vice
            President , I would use all this experience for the advancement of
            Inner Wheel .
          </p>
          <p>
            The unprecedented worldwide pandemic with its many restrictions has
            . only served to underline how important our ideals of personal
            service are .
          </p>
          <p>
            Working together in friendship and with International Understanding
            we have , through the dedication , kindness and generosity of
            members proved that Together We Can .
          </p>
          <p>
            Indeed , our first virtual International Inner Wheel Convention
            demonstrated our commitment to Lead the Change , encouraging us to
            embrace the three - year social project for the empowerment of women
            and girls everywhere .
          </p>
          <p>Strong Women , Stronger World .</p>
        </Col>
        <Col xs={12} md={6}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>About Inner Wheel</Card.Title>
              <Card.Text>
                Inner Wheel is an international women's organization with clubs
                in over 100 countries. It was founded in 1924 by 27 ladies who
                were inspired to serve their communities. The organization is
                dedicated to promoting friendship, personal service, and
                international understanding. Inner Wheel has over 100,000
                members worldwide, and its members are involved in various
                service projects that benefit their local communities and
                international causes.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Page1;
