import React from "react";
import "../style/nktaindexpage.css";
function IndexPage({ imagesrc, tableofcontent, basepath }) {
  console.log("IndexPage");

  const DynamicLink = ({ url, linkText, pageNumber }) => {
    const dynamicUrl = `${url}#page-${pageNumber}`;

    return (
      <div>
        <a className="text-dark" href={dynamicUrl}>
          {linkText}
        </a>
      </div>
    );
  };

  return (
    <>
      <div className="indexpage-container">
        <div className="indexpage-content pt-1" style={{ textAlign: "left" }}>
          <h5 className="ms-5 ps-5">
            <div className="ms-3 ps-3">INDEX</div>
          </h5>

          {tableofcontent.map((item, index) => (
            <div key={index} className="m-0">
              <strong className="text-secondary">{item.title}</strong>
              <table>
                {item.subtitles.map((ele, i) => {
                  return (
                    <tr>
                      <td style={{ width: "90%" }}>
                        <DynamicLink
                          url={basepath}
                          pageNumber={ele.pageNo}
                          linkText={ele.subtitle}
                        />
                      </td>
                      <td> {ele.pageNo}</td>
                    </tr>
                  );
                })}
              </table>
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
