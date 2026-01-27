import React from "react";
import "../style/nktaindexpage.css";

function IndexPage({ imagesrc, tableofcontent, basepath }) {
  const DynamicLink = ({ url, linkText, pageNumber }) => {
    const dynamicUrl = `${url}#page-${pageNumber}`;

    return (
      <a className="index-link" href={dynamicUrl}>
        {linkText}
      </a>
    );
  };

  return (
    <div className="indexpage-container">
      {/* CONTENT */}
      <div className="indexpage-content" style={{ textAlign: "left" }}>
        <h5>
          <div>INDEX</div>
        </h5>

        {tableofcontent.map((item, index) => (
          <div key={index}>
            <strong>{item.title}</strong>

            <table>
              <tbody>
                {item.subtitles.map((ele, i) => (
                  <tr key={i}>
                    <td>
                      <DynamicLink
                        url={basepath}
                        pageNumber={ele.pageNo}
                        linkText={ele.subtitle}
                      />
                    </td>
                    <td>{ele.pageNo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      {/* BACKGROUND */}
      <div className="index-bgimg">
        <img
          src={imagesrc}
          style={{ width: "100%", height: "auto" }}
          alt="Index Background"
        />
      </div>
    </div>
  );
}

export default IndexPage;
