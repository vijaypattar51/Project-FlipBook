import { Container, Row, Col } from "react-bootstrap";
import React from "react";
import "../style/FourImageModule.css";

const FourImageGalary = ({ fourby1data }) => {
  return (
    <>
      <Container>
        <h4>pageTitle</h4>
        {/* Loop through data -> fourby1data */}
        {fourby1data.map((item, index) => {
          const Component = React.lazy(() => import(`./${item.component}`));

          return (
            <Page number={index}>
              <Component key={index} {...item.data} />
            </Page>
          );
        })}
        <Row style={{ height: "100px", marginBottom: "7%" }} className="px-2">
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
      </Container>
    </>
  );
};
export default FourImageGalary;
