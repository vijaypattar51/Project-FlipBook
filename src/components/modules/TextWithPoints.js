import React from "react";
import { Container, Row } from "react-bootstrap";
import { CheckLg } from "react-bootstrap-icons";
import "../style/TextWithPoints.css";

const TextWithPoints = ({ textwithpoints, pageTitle, pageSubTitle }) => {
  return (
    <>
      <Container>
        <h5 className="goalstext text-secondary" style={{ marginTop: "20px" }}>
          {pageTitle}
        </h5>
        <h5
          className="goalstext text-secondary"
          style={{ textAlign: "center" }}
        >
          {pageSubTitle}
        </h5>

        {textwithpoints.map((item, index) => {
          return (
            <Row>
              <div className="textwithpointcheckmark">
                <CheckLg color="#FF6978" size={20} />
              </div>
              <div className="textcarddesign col-12 pb-4">
                {item.profileTitle}
              </div>
            </Row>
          );
        })}
      </Container>
    </>
  );
};

export default TextWithPoints;
