import Card from "react-bootstrap/Card";

function ImageAndTextExample() {
  return (
    <>
      <Card className="TwoImageGalary">
        <Card.Img
          variant="top"
          src="/flipbookimages/image1.avif"
          width="250px"
          height="100px"
        />
        <Card.Body>
          <Card.Text>With Association cccc Azagu Annamaili</Card.Text>
        </Card.Body>
      </Card>
      <br />
      <Card>
        <Card.Body>
          <Card.Img
            variant="top"
            src="/flipbookimages/image1.avif"
            width="250px"
            height="100px"
          />
        </Card.Body>
        <Card.Text>With Past IIW President Zenida Farcon</Card.Text>
      </Card>
    </>
  );
}

export default ImageAndTextExample;
