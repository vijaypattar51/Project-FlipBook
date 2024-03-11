import { Card, Col, Container, Row } from "react-bootstrap";
function TwoImageGalary() {
  return (
    <>
      <Container className="container-fluid">
        <Col>
          <Row>
            <Card>
              <Card.Img
                variant="top"
                src="/flipbookimages/image1.avif"
                width="250px"
                height="100px"
              />
              <Card.Text>With Association cccc Azagu Annamaili</Card.Text>
            </Card>
          </Row>
          <br />
          <Row>
            <Card className="container-fluid">
              <Card.Img
                variant="top"
                src="/flipbookimages/image1.avif"
                width="250px"
                height="100px"
              />
              <Card.Text>With Past IIW President Zenida Farcon</Card.Text>
            </Card>
          </Row>
        </Col>
      </Container>
    </>
  );
}

export default TwoImageGalary;
