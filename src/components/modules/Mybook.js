import HTMLFlipBook from "react-pageflip";
import React, { useState, useEffect } from "react";
import "../style/Mybook.css";
import SingleImageProfile from "./SingleImageProfile";
import flipbookData from "../data/innerWheel.json";
import Gridbackground from "./Fourimagegrid";
import Fourimagegrid from "./Fourimagegrid";

const PageCover = React.forwardRef((props, ref) => {
  return (
    <div className="cover" ref={ref} data-density="hard">
      <div>
        <h2>{props.children}</h2>
      </div>
    </div>
  );
});

const imageInfos = [
  {
    imageSource: "/Images/Trish.jpg",
    profileTitle: "John Doe - Special Title 1",
    cardWidth: "12rem",
    cardHeight: "95%"
  },
  {
    imageSource: "/Images/Trish.jpg",
    profileTitle: "John Doe - Special Title 2",
    cardWidth: "12rem",
    cardHeight: "95%"
  },
  {
    imageSource: "/Images/Trish.jpg",
    profileTitle: "Jane Doe - Special Title 3",
    cardWidth: "12rem",
    cardHeight: "95%"
  },
  // {
  //   imageSource: "/Images/Trish.jpg",
  //   profileTitle: "Jane Doe - Special Title 3",
  //   cardWidth: "12rem",
  //   cardHeight: "95%"
  // },
 // Add more image info objects as needed
];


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

            return (
              <Page number={index}>
                <Component key={index} {...page.data} />
              </Page>
            );
          })}
          {/* <Page number="1">
            <hr></hr>
            <SingleImageProfile></SingleImageProfile>
          </Page>
          <Page number="2">
            <Gridbackground></Gridbackground>
          </Page>
          <Page number="3">
            <hr></hr>
            <Gridbackground></Gridbackground>
          </Page>
          <Page number="4">
          <Fourimagegrid imageInfos={imageInfos} />
          </Page>
          <Page number="5"></Page>
          <Page number="6"></Page>
          <Page number="7"></Page>
          <Page number="8"></Page>
          <Page number="9"></Page>
          <Page number="10"></Page>
          <Page number="11"></Page>
          <Page number="12"></Page>
          <Page number="13"></Page>
          <Page number="14"></Page>
          <Page number="15"></Page>
          <Page number="16"></Page>
          <Page number="17"></Page>
          <Page number="18"></Page>
          <Page number="19"></Page>
          <Page number="20"></Page>
          <Page number="21"></Page>
          <Page number="22"></Page>
          <Page number="23"></Page>
          <Page number="24"></Page>
          <Page number="25"></Page>
          <Page number="26"></Page>
          <Page number="27"></Page>
          <Page number="28"></Page>
          <Page number="29"></Page>
          <Page number="30"></Page>
          <Page number="31"></Page>
          <Page number="32"></Page>
          <Page number="33"></Page>
          <Page number="34"></Page>
          <Page number="35"></Page>
          <Page number="36"></Page>
          <Page number="37"></Page>
          <Page number="38"></Page>
          <Page number="39"></Page>
          <Page number="40"></Page>
          <Page number="41"></Page>
          <Page number="42"></Page>
          <Page number="43"></Page>
          <Page number="44"></Page>
          <Page number="45"></Page>
          <Page number="46"></Page>
          <Page number="47"></Page>
          <Page number="48"></Page>
          <Page number="49"></Page>
          <Page number="50"></Page> */}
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
