import React, { useState, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import "../style/Mybook.css";
import flipbookData from "../data/innerWheel.json";

const PageCover = React.forwardRef((props, ref) => {
  return (
    <div className="cover" ref={ref} data-density="hard">
      <div>
        <h2>{props.children}</h2>
      </div>
    </div>
  );
});

// const imageInfos = [
//   {
//     imageSource: "/Images/Trish.jpg",
//     profileTitle: "John Doe - Special Title 1",
//     cardWidth: "12rem",
//     cardHeight: "95%"
//   },
//   {
//     imageSource: "/Images/Trish.jpg",
//     profileTitle: "John Doe - Special Title 2",
//     cardWidth: "12rem",
//     cardHeight: "95%"
//   },
//   {
//     imageSource: "/Images/Trish.jpg",
//     profileTitle: "Jane Doe - Special Title 3",
//     cardWidth: "12rem",
//     cardHeight: "95%"
//   },
//   // {
//   //   imageSource: "/Images/Trish.jpg",
//   //   profileTitle: "Jane Doe - Special Title 3",
//   //   cardWidth: "12rem",
//   //   cardHeight: "95%"
//   // },
//  // Add more image info objects as needed
// ];

const Page = React.forwardRef((props, ref) => {
  const isCoverPage = props.number === "cover";
  const isEvenPage = props.number % 2 === 0;

  // Set styles based on whether it's even or odd page
  const pageStyle = isEvenPage
    ? { background: "#f0f0f0", color: "#333" }
    : { background: "#ddd", color: "#555" };

  return (
    <div className="page" ref={ref} style={pageStyle}>
      <div className="page-content">
        <div className="logo-container">
          <div className="logo rounded-circle border bg-primary">
            <img
              className="logo rounded-circle border bg-primary"
              src="/Images/Trish.jpg"
              alt="Logo"
            />
          </div>
        </div>
        <div className="page-main-content">{props.children}</div>
      </div>

      <div className="page-footer bg-primary">
        <div className="page-number-container rounded-circle bg-light text-dark">
          <p className="page-number">{props.number}</p>
        </div>
      </div>
    </div>
  );
});

function MyBook(props) {
  const [pages, setPages] = useState([]);

  useEffect(() => {
    // Fetch data from JSON file
    // Assuming flipbookData.json is an array of page objects
    setPages(flipbookData);
  }, []);

  return (
    <div className="bg-container">
      <div className="album-web bg-light">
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
          overflow="hidden"
        >
          <PageCover>WELCOME TO INNERWHEEL</PageCover>
          <PageCover></PageCover>
          {pages.map((page, index) => {
            const Component = React.lazy(() => import(`./${page.component}`));
            console.log(page, Component);
            return (
              <Page number={index + 1} key={index} className="test">
                <React.Suspense fallback={<div>Loading...</div>}>
                  <Component {...page.data} />
                </React.Suspense>
              </Page>
            );
          })}
          {/* <Page number="4"></Page>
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
          <Page number="50"></Page>  */}
          {/* <PageCover></PageCover> */}
          <PageCover>Thank You</PageCover>
        </HTMLFlipBook>
        <br />
        <br />
      </div>
    </div>
  );
}

export default MyBook;
