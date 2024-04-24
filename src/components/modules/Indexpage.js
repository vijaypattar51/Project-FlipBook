import React from "react";

function Indexpage({ item, imagesrc }) {
  return (
    <>
      <div
        className="indextextcenter"
        style={{ position: "relative", bottom: "-60px" }}
      >
        <h5>INDEX</h5>
        
      </div>

      <img src={imagesrc} height="450px" width="100%" />
    </>
  );
}

export default Indexpage;
