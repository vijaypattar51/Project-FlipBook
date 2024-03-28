import React from "react";
import { Container } from "react-bootstrap";

const emptyHTMLPage = ({ pageText, pageTitle, imageSource }) => {
  return (
    <>
      <Container>
        <h5>{pageTitle}</h5>
        <img
          className="htmlprofile"
          src={imageSource}
          style={{ height: "90%", width: "90%", clipPath: "circle(35%)" }}
        />
        <div className="page-text"></div>
        <p dangerouslySetInnerHTML={{ __html: pageText }} />
      </Container>
    </>
  );
};
export default emptyHTMLPage;
