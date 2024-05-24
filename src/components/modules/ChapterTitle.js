import React from "react";
import { Container } from "react-bootstrap";
import "../style/ChapterTitle.css";

function ChapterTitle({ profileTitle }) {
  return (
    <>
      <Container>
        <div
          className="outercard bg-warning"
          style={{
            marginTop: "30px",
          }}
        >
          <div className="ver-line1"></div>
          <div className="ver-line2"></div>
          <div className="circle-design1"></div>
          <div className="circle-design2"></div>

          <div
            className="innercard bg-success"
            style={{
              height: "300px",
              width: "300px",
              backgroundColor: "red",
              marginLeft: "50px",
            }}
          >
            <div>
              <h1
                className="cardesign"
                style={{ textAlign: "center" }}
                dangerouslySetInnerHTML={{ __html: profileTitle }}
              ></h1>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

export default ChapterTitle;
