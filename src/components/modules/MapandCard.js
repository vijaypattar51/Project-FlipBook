import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "../style/MapandCard.css"; // Import your CSS file

const MapAndCard = () => {
  return (
    <div className="map-container">
      <h5 className="text-center my-3">INNER WHEEL DISTRICTS IN INDIA</h5>
      <div className="d-flex justify-content-center mb-3">
        <img src="images/innerwheel/map2.png" alt="A" className="img-fluid" />
      </div>

      <div>
        <Card className="map-card">
          <Card.Body>
            <Container>
              <Row>
                <Col className="col-4 p-0 m-0">
                  <h6>Association Statistics</h6>
                </Col>
                <Col className="col-4 p-0 m-0">
                  <h6>IIW Statistics</h6>
                </Col>
                <Col className="col-4 p-0 m-0">
                  <h6>District 317 Statistics</h6>
                </Col>
              </Row>
              <Row>
                <Col className="col-4 p-0 m-0">
                  <ul>
                    <li className="text-start">New Clubs: 62</li>
                    <li className="text-start">Total Members: 56,902</li>
                    <li className="text-start">Total Clubs: 1724</li>
                    <li className="text-start">Districts: 27</li>
                  </ul>
                </Col>
                <Col className="col-4 p-0 m-0">
                  <ul>
                    <li className="text-start">Countries: 100</li>
                    <li className="text-start">Districts: 182</li>
                    <li className="text-start">Clubs: 4000</li>
                    <li className="text-start">Members: 1,20,000</li>
                  </ul>
                </Col>
                <Col className="col-4 p-0 m-0">
                  <ul>
                    <li className="text-start">Number of Clubs: 74</li>
                    <li className="text-start">Number of Members: 3264</li>
                  </ul>
                </Col>
              </Row>
            </Container>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default MapAndCard;
