import React from "react";
import { Container } from "react-bootstrap";
import {
  ChatLeftQuote,
  ChatRightQuote,
  Quote,
  ChatQuote,
} from "react-bootstrap-icons";
import "../style/EmptyHTMLPage.css";

const emptyHTMLPage = ({ pageText, pageTitle, imageSource }) => {
  return (
    <>
      <Container>
        <h5>{pageTitle}</h5>

        <div className="page-text"></div>
        <p
          style={{ textAlign: "justify", }}
          dangerouslySetInnerHTML={{ __html: pageText }}
        />
      </Container>
    </>
  );
};
export default emptyHTMLPage;
