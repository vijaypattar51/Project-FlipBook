import { CardText, Container, Row } from "react-bootstrap";
import React, { useEffect } from "react";
import "../style/TwoBy1Data.css";

const TwoBy1Data = ({ twoby1data, profileTitle, item }) => {
  useEffect(() => {
    console.log("", { twoby1data, profileTitle, item });
  }, []);
  return (
    <>
      <Container>
        {/* Loop through data -> fourby1data */}
        <h5 style={{ marginTop: "-10px" }}>{profileTitle}</h5>
        {twoby1data.map((item, index) => {
          return (
            <Row
              className="twoby1data-row"
              style={{ height: "250px", marginBottom: "-10px" }}
            >
              {" "}
              <div className="dotpoint"></div>
              <div className="parentdiv" style={{ height: "250px" }}>
                <h4 className="resize text-primary">{item.profileTitle}</h4>

                <img
                  className="imageborder"
                  src={item.imagesrc}
                  height="75%"
                  width="100%"
                />
              </div>
            </Row>
          );
        })}
      </Container>
    </>
  );
};
export default TwoBy1Data;
