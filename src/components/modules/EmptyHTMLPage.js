import React from "react";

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
