import React from "react";

const emptyHTMLPage = (pageText) => {
  return (
    <>
      <div className="page-text">
        <p dangerouslySetInnerHTML={{ __html: pageText.pageText }} />
      </div>
    </>
  );
};
export default emptyHTMLPage;
