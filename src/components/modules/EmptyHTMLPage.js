import React from "react";
import { Container } from "react-bootstrap";
import {
  ChatLeftQuote,
  ChatRightQuote,
  Quote,
  ChatQuote,
} from "react-bootstrap-icons";
import "../style/EmptyHTMLPage.css";

import "../style/EmptyHTMLPage.css";

const EmptyHTMLPage = ({ pageText, imageURL }) => {
  // Modify pageText to add style to <p> tags
  const modifiedPageText = pageText.replace(
    /<p>/g,
    '<p style="margin-bottom: 5px;">'
  );

  return (
    <div className="page-container">
      <div
        className="page-text"
        style={{ textAlign: "justify" }}
        dangerouslySetInnerHTML={{ __html: modifiedPageText }}
      />
    </div>
  );
};

export default EmptyHTMLPage;
