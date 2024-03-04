import HTMLFlipBook from "react-pageflip";
import React, { useState } from "react";
import "../style/Mybook.css";
import TwoImageModule from "../modules/TwoImageModule";
import TwoImageModule2 from "../modules/TwoImageModule2";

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
      <h1>Page Header</h1>
      <p>{props.children}</p>
      <p>{props.number}</p>
    </div>
  );
});

function MyBook(props) {
  const [text, setText] = useState("Will be displayed here.");

  return (
    <div className="bg-container">
      <div className="album-web">
        <HTMLFlipBook
          width={400}
          height={500}
          minWidth={315}
          maxWidth={1000}
          minHeight={420}
          maxHeight={1350}
          showCover={true}
          flippingTime={1000}
          style={{ margin: "0 auto", marginTop: "20px" }}
          maxShadowOpacity={0.5}
        >
          <PageCover>WELCOME TO INNERWHEEL</PageCover>
          <PageCover></PageCover>
          <Page>
            <TwoImageModule></TwoImageModule>
          </Page>

          <Page></Page>
          <Page>
            <hr></hr>
          </Page>
          <Page>
            <hr></hr>
          </Page>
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
