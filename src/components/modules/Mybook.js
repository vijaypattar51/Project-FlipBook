import React, { useState, useEffect, useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../style/Mybook.css";
import flipbookData from "../data/innerWheel.json";
import Zoom from "./Zoom";

const PageCover = React.forwardRef(({ imageSource, children }, ref) => {
  return (
    <div className="cover" ref={ref} data-density="hard">
      <img
        src={imageSource}
        alt="Cover"
        style={{ width: "100%", height: "100%" }}
      />
      <div>
        <h2>{children}</h2>
      </div>
    </div>
  );
});

const Page = React.forwardRef((props, ref) => {
  const { backgroundImage } = props;
  const pageStyle = {
    backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
  };

  return (
    <div className="page" ref={ref} style={pageStyle}>
      <div className="page-content">
        <div className="logo-container">
          <div className="logo rounded-circle border bg-primary">
            <img
              className="logo rounded-circle border bg-primary"
              src="/images/innerwheel/logo.png"
              alt="Logo"
            />
          </div>
        </div>
        <div
          className={`${
            props.subbgimg
              ? props.subbgimg + " " + "page-main-content"
              : "page-main-content"
          }`}
        >
          {props.children}
        </div>
      </div>
      <div className="page-footer bg-primary">
        {props.number > 0 && (
          <div className="page-number-container rounded-circle bg-light text-dark">
            <p className="page-number">{props.number}</p>
          </div>
        )}
      </div>
    </div>
  );
});

function MyBook(props) {
  const [pages, setPages] = useState([]);
  const pageFlipRef = useRef(null);

  useEffect(() => {
    // Fetch data from JSON file
    // Assuming flipbookData.json is an array of page objects
    // three array club flipbookData,flipbookData01 & flipbookData02
    const fullflipbookData = flipbookData.concat(
      flipbookData01,
      flipbookData02
    );

    setPages(fullflipbookData);

    // Attach event listener for arrow key navigation
    const handleKeyDown = (event) => {
      switch (event.keyCode) {
        case 37: // Left arrow key
          if (pageFlipRef.current && pageFlipRef.current.pageFlip) {
            pageFlipRef.current.pageFlip().flipPrev();
          }
          break;
        case 39: // Right arrow key
          if (pageFlipRef.current && pageFlipRef.current.pageFlip) {
            pageFlipRef.current.pageFlip().flipNext();
          }
          break;
        default:
          break;
      }
    };

    // Add event listener for keyboard navigation
    window.addEventListener("keydown", handleKeyDown);

    // Clean up function to remove event listener
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  const downloadPdf = () => {
    const pagesToRender = [];

    // Get all the page elements and render them to images
    for (let i = 0; i < pages.length; i++) {
      const pageElement = document.getElementById(`page-${i}`);
      if (pageElement) {
        // Check if the page element is visible
        if (pageElement.offsetWidth > 0 && pageElement.offsetHeight > 0) {
          // If the element is visible and has non-zero dimensions, render it
          pagesToRender.push(html2canvas(pageElement));
        } else {
          console.error(
            `Page ${i} element is not visible or has zero dimensions.`
          );
        }
      } else {
        console.error(`Page ${i} element not found.`);
      }
    }

    Promise.all(pagesToRender).then((canvasPages) => {
      const pdf = new jsPDF();
      canvasPages.forEach((canvas, index) => {
        if (index !== 0) {
          pdf.addPage();
        }
        pdf.addImage(
          canvas,
          "JPEG",
          0,
          0,
          pdf.internal.pageSize.width,
          pdf.internal.pageSize.height
        );
      });
      pdf.save("flipbook.pdf");
    });
  };

  const [zoomLevel, setZoomLevel] = useState(1);

  return (
    <div className="bg-container">
      <div className="album-web">
        <Zoom zoomLevel={zoomLevel} setZoomLevel={setZoomLevel} />
        <HTMLFlipBook
          width={450}
          height={585}
          minWidth={315}
          maxWidth={1000}
          minHeight={420}
          maxHeight={1350}
          showCover={true}
          flippingTime={1000}
          style={{
            margin: "0 auto",
            transform: `scale(${zoomLevel})`,
            transition: "transform 0.5s ease-in-out",
          }}
          maxShadowOpacity={0.5}
          maxOpacity={10}
          ref={pageFlipRef}
        >
          <PageCover imageSource="/images/innerwheel/coverpage.png">
            Cover Page
          </PageCover>
          {pages.map((page, index) => {
            const Component = React.lazy(() => import(`./${page.component}`));
            return (
              <Page
                number={page.pageNumber}
                subbgimg={page.subbgimg}
                backgroundImage={page.backgroundImage}
                key={index}
              >
                {/* Render the component for this page */}
                <div id={`page-${index}`}>
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <Component {...page.data} />
                  </React.Suspense>
                </div>
              </Page>
            );
          })}
          <PageCover imageSource="/images/innerwheel/lastcover.png">
            Last Page
          </PageCover>
        </HTMLFlipBook>
        <br />
        {/* <button onClick={downloadPdf}>Download as PDF</button> */}
        <br />
        <br />
      </div>
    </div>
  );
}

export default MyBook;
