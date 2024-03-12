import HTMLFlipBook from "react-pageflip";
import React, { useState, useEffect } from "react";
import "../style/Mybook.css";
import SingleImageProfile from "./SingleImageProfile";
import flipbookData from "../data/innerWheel.json";
import Gridbackground from "./Fourimagegrid";

const PageCover = React.forwardRef((props, ref) => {
  return (
    <div className="cover" ref={ref} data-density="hard">
      <div>
        <h2>{props.children}</h2>
      </div>
    </div>
  );
});

const Page = React.forwardRef((props, ref) => {
  return (
    <div className="page" ref={ref}>
      <div className="page-content">
        <div className="page-header">
          <h5>Page Header</h5>
        </div>
        <div className="page-main-content">{props.children}</div>
      </div>
      <p className="page-number">{props.number}</p>
    </div>
  );
});

function MyBook(props) {
  const [text, setText] = useState("Will be displayed here.");
  const [pages, setPages] = useState([]);

  useEffect(() => {
    // Fetch data from JSON file
    // Assuming flipbookData.json is an array of page objects
    setPages(flipbookData);
  }, []);
  return (
    <div className="bg-container">
      <div className="album-web">
        <HTMLFlipBook
          width={450}
          height={585}
          minWidth={315}
          maxWidth={1000}
          minHeight={420}
          maxHeight={1350}
          showCover={true}
          flippingTime={1000}
          style={{ margin: "0 auto" }}
          maxShadowOpacity={0.5}
          maxOpacity={10}
        >
          <PageCover>WELCOME TO INNERWHEEL</PageCover>
          <PageCover></PageCover>
          {pages.map((page, index) => {
            const Component = React.lazy(() => import(`./${page.component}`));
            console.log(page, Component);
            return (
              <Page number={index}>
                <Component key={index} {...page.data} />
              </Page>
            );
          })}

          <PageCover></PageCover>
          <PageCover>Thank You</PageCover>
        </HTMLFlipBook>
        <br></br>
        <br></br>
      </div>
    </div>
  );
}

export default MyBook;
