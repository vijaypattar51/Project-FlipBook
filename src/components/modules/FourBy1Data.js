import { Container, Row } from "react-bootstrap";
import React, { useEffect } from "react";
import "../style/FourBy1.css";

const FourBy1Data = ({ fourby1data, pageTitle, item }) => {
  useEffect(() => {
    console.log("FourImageGalary", { fourby1data, pageTitle, item });
  }, []);
  return (
    <>
      <Container>
        {/* Loop through data -> fourby1data */}
        <h5>{pageTitle}</h5>
        {fourby1data.map((item, index) => {
          return (
            <Row
              style={{ height: "100px", marginBottom: "7%" }}
              className="px-2"
            >
              <div className="flipbookimage col-2">
                <img className="flipbookimages" src={item.imagesrc} />
              </div>
              <div className="card-container col-10 bg-primary ">
                <div className="flipbooktext m-0 p-0">
                  <p className="fw-bold pt-1 px-0 pb-0 m-0 text-white">
                    {item.line1}
                  </p>
                  <p className="fw-bold p-0 m-0">{item.line2}</p>
                  <p className="minimize p-0 m-0">{item.line3}</p>
                </div>
              </div>
            </Row>
          );
        })}
        {/* <Row style={{ height: "100px", marginBottom: "7%" }} className="px-2">
          <div className="flipbookimage col-2">
            <img className="flipbookimages" src={item.imagesrc} />
          </div>
          <div className="card-container col-10 bg-primary ">
            <div className="flipbooktext m-0 p-0">
              <p className="fw-bold pt-1 px-0 pb-0 m-0 text-white">
                {item.line1}
              </p>
              <p className="fw-bold p-0 m-0">{item.line2}</p>
              <p className="minimize p-0 m-0">{item.line3}</p>
            </div>
          </div>
        </Row> */}
      </Container>
    </>
  );
};
export default FourBy1Data;
