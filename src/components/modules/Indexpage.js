import React from "react";
import "../style/Indexpage.css";
function IndexPage({ imagesrc, tableofcontent, title, subtitles }) {
  console.log("IndexPage");
  return (
    <>
      <div className="indexpage-container">
        <div className="indexpage-content" style={{ textAlign: "left" }}>
          <h5 className="ms-5 ps-5">
            <div className="ms-3 ps-3">INDEX</div>
          </h5>
          {tableofcontent.map((item, index) => (
            <div key={index} className="m-0">
              <strong>{item.title}</strong>
              <div>
                {item.subtitles.map((ele, i) => {
                  return (
                    <div>
                      {ele.subtitle} {ele.pageNo}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="index-bgimg">
          <img
            src={imagesrc}
            style={{ height: "auto", width: "100%" }}
            alt="Content"
          />
        </div>
      </div>
    </>
  );
}

export default IndexPage;
