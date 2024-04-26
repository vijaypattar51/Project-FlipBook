import React from "react";
import { Container } from "react-bootstrap";
import "../style/EmptyHTMLPage.css";

const EmptyHTMLPage = ({ pageText, pageTitle, pageSubtitle }) => {
  const hasListItems = /<li[^>]*>/.test(pageText); // Check if <li> tags are present

  const paddingBottom = hasListItems ? "20px" : "0";

  const addGapBetweenListItems = (text) => {
    return text.replace(
      /<li[^>]*>/g,
      '<div style="padding-bottom: 5px;"></div><li>'
    );
  };

  return (
    <>
      <Container className={`li-spacing ${hasListItems ? "pb-1" : ""}`}>
        <h5 className="pagetitlespacing" style={{ marginTop: "20px" }}>
          {pageTitle}
        </h5>
        {pageSubtitle && (
          <h6 className="pagesubtitlespacing">{pageSubtitle}</h6>
        )}
        <div className="page-text" style={{ textAlign: "justify" }}>
          <div
            dangerouslySetInnerHTML={{
              __html: addGapBetweenListItems(pageText),
            }}
            style={{ paddingBottom: paddingBottom }}
          />
        </div>
      </Container>
    </>
  );
};

export default EmptyHTMLPage;
