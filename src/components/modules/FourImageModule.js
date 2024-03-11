import { Container, Row, Col } from "react-bootstrap";
import React from "react";
import "../style/FourImageModule.css";
// import './App.css';
const FourImageGalary = () => {
  return (
    <>
      <Container>
        <Row style={{ height: "100px", marginBottom: "7%" }} className="px-2">
          <div className="flipbookimage col-2">
            <img className="flipbookimages" src="/flipbookimages/image1.jpg" />
          </div>
          <div className="card-container col-10 bg-primary ">
            <div className="flipbooktext m-0 p-0">
              <p className="fw-bold pt-1 px-0 pb-0 m-0 text-white">
                Association Executive Committee 2023-24 Association President &
                National Representative
              </p>
              <p className="fw-bold p-0 m-0">
                Mrs. PREETI GUGNANI (District 301)
              </p>
              <p className="minimize p-0 m-0">
                {DataTransfer.teoimage.address} {}
                399/19, Green Road, Rohtak-124001, Haryana 9991250000/7506200000
                iwindiaPreetigugnani@gmail.com
              </p>
            </div>
          </div>
        </Row>
        <Row style={{ height: "100px", marginBottom: "7%" }} className="px-2">
          <div className="flipbookimage col-2">
            <img className="flipbookimages" src="/flipbookimages/image1.jpg" />
          </div>
          <div className="card-container col-10 bg-primary">
            <div className="flipbooktext m-0 p-0">
              <p className="fw-bold pt-1 px-0 pb-0 m-0 text-white">
                Association vice president & deputy national representative
              </p>
              <p className="fw-bold p-0 m-0">Mrs. SUNITA JAIN (District 305)</p>
              <p className="minimize p-0 m-0">
                T-1 T-3, Parikalp Home A- 37/38, Harishankar Puram
                Gwalior-474002 (M.P.) 9425115-409 jainsunita.lwc@gmail.com
              </p>
            </div>
          </div>
        </Row>
        <Row style={{ height: "100px", marginBottom: "7%" }} className="px-2">
          <div className="flipbookimage col-2">
            <img className="flipbookimages" src="/flipbookimages/image1.jpg" />
          </div>
          <div className="card-container col-10 bg-primary">
            <div className="flipbooktext m-0 p-0">
              <p className="fw-bold pt-1 px-0 pb-0 m-0 text-white">
                Immediate Past Association President
              </p>
              <p className="fw-bold p-0 m-0">
                President DR. SURJIT KAUR (District 307)
              </p>
              <p className="minimize p-0 m-0">
                Kapurthala Hospital & Nursing Home, Jalandhar Road, Kapurthala
                -144601, Punjab 9814063457 iwsurjitdr@gmail.com
              </p>
            </div>
          </div>
        </Row>
        <Row style={{ height: "100px", marginBottom: "7%" }} className="px-2">
          <div className="flipbookimage col-2">
            <img className="flipbookimages" src="/flipbookimages/image1.jpg" />
          </div>
          <div className="card-container col-10 bg-primary">
            <div className="flipbooktext m-0 p-0">
              <p className="fw-bold pt-1 px-0 pb-0 m-0 text-white">
                Honorary Association Secretary
              </p>
              <p className="fw-bold p-0 m-0">
                Mrs. VINUTHA HARISH (District 319)
              </p>
              <p className="minimize p-0 m-0">
                Sriram, 364 19th F Main Road, 1st N Block Rajajinagar Bangalore
                560010, Karnataka 9448088052 vinuthaharishas2324@gmail.com
              </p>
            </div>
          </div>
        </Row>
      </Container>
    </>
  );
};
export default FourImageGalary;
