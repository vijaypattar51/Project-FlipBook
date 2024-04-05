import React from "react";
import { Container } from "react-bootstrap";

const emptyHTMLPage = ({ pageText, pageTitle }) => {
  return (
    <>
      <Container>
        <h5 className="pagetitlespacing" style={{ marginTop: "20px" }}>
          {pageTitle}
        </h5>

        <div className="page-text"></div>
        <p
          style={{ textAlign: "justify" }}
          dangerouslySetInnerHTML={{ __html: pageText }}
        />
      </Container>
    </>
  );
};

export default emptyHTMLPage;
