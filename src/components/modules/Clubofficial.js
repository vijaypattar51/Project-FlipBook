import React from "react";
import { Col, Row, Card } from "react-bootstrap";
import "../style/Clubofficial.css";

const Clubofficial = ({ name, tableData, presidents }) => {
  const chunkArray = (arr, chunkSize) => {
    const chunkedArr = [];
    const numChunks = Math.ceil(arr.length / chunkSize);

    for (let i = 0; i < numChunks; i++) {
      const start = i * chunkSize;
      const end = Math.min(start + chunkSize, arr.length);
      const chunk = arr.slice(start, end);
      chunkedArr.push(chunk);
    }
    return chunkedArr;
  };

  // Divide presidents array into chunks of two
  const presidentChunks = chunkArray(presidents, 2);

  // Calculate the total number of cards
  const totalCards = presidentChunks.reduce(
    (acc, chunk) => acc + chunk.length,
    0
  );

  return (
    <Card className="clubofficial-card">
      <Card.Body className="bg-secondary">
        {/* First Row */}
        <Row>
          <Col>
            <h3 className="text-light">{name}</h3>
          </Col>
        </Row>
        {tableData.map(({ label, value }, index) => (
          <Row key={index} className="president-table text-light">
            <Col xs={4}>{label}</Col>
            <Col xs={6} style={{ display: "flex", alignItems: "center" }}>
              <span style={{ marginRight: "10px" }}>: </span>{" "}
              <span>{value}</span>
            </Col>
          </Row>
        ))}
        {presidentChunks.map((chunk, chunkIndex) => (
          <Row key={chunkIndex} className="president-card-row">
            {" "}
            {chunk.map(({ role, name, address, email, phone }, idx) => {
              const cardIndex = chunkIndex * 2 + idx;
              const isFifthCard = cardIndex === 4;
              return (
                <Col
                  key={idx}
                  md={6}
                  xs={6}
                  className={isFifthCard ? "offset-md-3" : ""}
                  style={{
                    marginBottom: "10px",
                    marginTop: "8px",
                  }}
                >
                  {cardIndex < 5 && (
                    <Card
                      className={`president-card bg-tertiary xs={6}${
                        isFifthCard ? " fifth-card" : ""
                      }`}
                    >
                      <div className="president-hanging"></div>
                      <div className="president-para">
                        <span style={{ fontSize: "12px", fontWeight: "bold" }}>
                          {role}
                        </span>
                        <br />
                        <span style={{ fontSize: "10px" }}>{name}</span>
                        <br />
                        <span style={{ fontSize: "8px" }}>{address}</span>
                        <br />
                        <span style={{ fontSize: "8px" }}>{email}</span>
                        <br />
                        <span style={{ fontSize: "8px" }}>{phone}</span>
                      </div>
                    </Card>
                  )}
                </Col>
              );
            })}
          </Row>
        ))}
      </Card.Body>
    </Card>
  );
};

export default Clubofficial;
