import { Container, Row } from "react-bootstrap";
import React, { useEffect } from "react";
import "../style/FourBy1.css";

const FourBy1Data = ({ fourby1data, pageTitle, isAkva }) => {
  useEffect(() => {
    console.log("FourImageGalary", { fourby1data, pageTitle, isAkva });
  }, []);
  return (
    <>
      <Container>
        {/* Loop through data -> fourby1data */}
        <h5 className="fourbyone-profile">{pageTitle}</h5>
        {fourby1data.map((item, index) => {
          return (
            <Row
              style={{ height: "90px", marginBottom: "20px" }}
              className="px-2 "
            >
              <div className="flipbookimage col-2">
                <img className="flipbookimages" src={item.imagesrc} />
              </div>
              <div
                className="card-container col-10 bg-primary"
                style={{ height: "104px" }}
              >
                <div className="flipbooktext">
                  <p
                    className={`${
                      isAkva
                        ? "fw-bold pt-1 px-0 pb-0 m-0 "
                        : "fw-bold pt-1 px-0 pb-0 m-0 text-dark"
                    }`}
                    style={{
                      fontSize: !isAkva ? "12px" : "12px",
                      color: isAkva ? "#1A3D6B" : "",
                    }}
                  >
                    {item.line1}
                  </p>

                  <p
                    className={`${
                      isAkva ? "fw-bold p-0 m-0" : "fw-bold p-0 m-0 text-light"
                    }`}
                    style={{ fontSize: "11px", color: isAkva ? "#333333" : "" }}
                  >
                    {item.line2}
                  </p>
                  <p
                    className="minimize text-light"
                    style={{ fontSize: "11px" }}
                  >
                    {item.line3}
                  </p>
                </div>
              </div>
            </Row>
          );
        })}
      </Container>
    </>
  );
};
export default FourBy1Data;
