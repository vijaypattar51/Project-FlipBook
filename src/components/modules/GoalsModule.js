import React from "react";
import { Container, Row } from "react-bootstrap";
import "../style/GoalsModule.css";

const GoalsModule = ({ goalsmodule, pageTitle, pageSubTitle }) => {
  return (
    <>
      <Container style={{ marginTop: "175px" }}>
        <h6 className="goalstext text-primary">{pageTitle}</h6>
        <h6 className="goalstext text-primary">{pageSubTitle}</h6>

        {goalsmodule.map((item, index) => {
          return (
            <Row>
              <div className="direction"></div>
              <div
                className="goalscarddesign col-12"
                style={{ height: "30px", margin: "4px", fontSize: "10px" }}
              >
                {item.profileTitle}
              </div>
            </Row>
          );
        })}
      </Container>
    </>
  );
};

export default GoalsModule;
