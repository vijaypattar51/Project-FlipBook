import React, { useState, useEffect, useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import ReactGA from "react-ga4";
import "../style/Mybook.css";
import flipbookData from "../data/innerWheel.json";
import Zoom from "./Zoom";
import flipbookData01 from "../data/innerWheel01.json";
import flipbookData02 from "../data/innerWheel02.json";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "@fortawesome/fontawesome-free/css/all.css";

// Initialize Google Analytics
ReactGA.initialize("G-CZ86KXQJQ9");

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
    width: "100%", // Set width to 100%
    height: "100%", // Set height to 100%
  };

  return (
    <div className="page" ref={ref} style={pageStyle}>
      <div className="page-content">
        <div className="logo-container">
          <img className="logo" src="/images/innerwheel/logo.png" alt="Logo" />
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
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showShareOptions, setShowShareOptions] = useState(false);

  useEffect(() => {
    const fullflipbookData = flipbookData.concat(
      flipbookData01,
      flipbookData02
    );
    setPages(fullflipbookData);

    const handleKeyDown = (event) => {
      switch (event.keyCode) {
        case 37: // Left arrow key
          if (pageFlipRef.current && pageFlipRef.current.pageFlip()) {
            pageFlipRef.current.pageFlip().flipPrev();
          }
          break;
        case 39: // Right arrow key
          if (pageFlipRef.current && pageFlipRef.current.pageFlip()) {
            pageFlipRef.current.pageFlip().flipNext();
          }
          break;
        default:
          break;
      }
    };

    const handleMouseClick = (event) => {
      // Prevent flipping page when clicking on the book
      event.stopPropagation();
    };

    const handleHashChange = () => {
      scrollToPageFromHash();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("click", handleMouseClick);
    window.addEventListener("hashchange", handleHashChange); // Listen for hash changes

    const checkFlipBookInstance = () => {
      if (pageFlipRef.current && pageFlipRef.current.pageFlip()) {
        scrollToPageFromHash();
      } else {
        requestAnimationFrame(checkFlipBookInstance);
      }
    };

    checkFlipBookInstance();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("click", handleMouseClick);
      window.removeEventListener("hashchange", handleHashChange); // Remove hash change listener
    };
  }, []);

  const scrollToPageFromHash = () => {
    const hash = window.location.hash;
    if (hash && hash.includes("page-")) {
      const pageNumber = parseInt(hash.substring(hash.indexOf("-") + 1));
      if (
        !isNaN(pageNumber) &&
        pageFlipRef.current &&
        pageFlipRef.current.pageFlip()
      ) {
        pageFlipRef.current.pageFlip().turnToPage(pageNumber);
      }
    }
  };

  const handlePageLinkClick = (pageNumber) => (event) => {
    event.preventDefault();
    console.log(`Attempting to turn to page: ${pageNumber}`);
    if (pageFlipRef.current && pageFlipRef.current.pageFlip()) {
      console.log("pageFlip instance is available.");
      pageFlipRef.current.pageFlip().turnToPage(pageNumber);
      window.location.hash = `page-${pageNumber}`;
      console.log(`Successfully turned to page: ${pageNumber}`);
    } else {
      console.error("pageFlip instance is not available.");
    }
  };

  const handleFlip = (event) => {
    const currentPageIndex = event.data;
    window.location.hash = `page-${currentPageIndex}`;
  };
  const downloadPdf = () => {
    const pagesToRender = [];

    // Iterate over all pages and capture their content
    for (let i = 0; i < pages.length; i++) {
      const pageElement = document.getElementById(`page-${i}`);
      if (pageElement) {
        // Capture content of all pages, visible or not
        pagesToRender.push(html2canvas(pageElement));
      } else {
        console.error(`Page ${i} element not found.`);
      }
    }

    // Once all pages are captured, create the PDF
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

      // Save the PDF with all the pages
      pdf.save("flipbook.pdf");
    });
  };

  const shareViaEmail = () => {
    const url = window.location.href;
    window.location.href = `mailto:?subject=Check%20out%20this%20flipbook&body=${encodeURIComponent(
      url
    )}`;
  };

  const shareOnWhatsApp = () => {
    const url = window.location.href;
    window.open(`whatsapp://send?text=${encodeURIComponent(url)}`);
  };

  const copyLinkToClipboard = () => {
    const url = window.location.href;
    navigator.clipboard
      .writeText(url)
      .then(() => {
        alert("Link copied to clipboard!");
      })
      .catch((error) => {
        console.error("Failed to copy:", error);
      });
  };

  const shareOnFacebook = () => {
    const url = window.location.href;
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      "_blank"
    );
  };

  const toggleShareOptions = () => {
    setShowShareOptions(!showShareOptions);
  };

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
          startZIndex={1}
          flippingTime={1000}
          style={{
            margin: "0 auto",
            transform: `scale(${zoomLevel})`,
            transition: "transform 0.5s ease-in-out",
          }}
          maxShadowOpacity={0.5}
          maxOpacity={10}
          ref={pageFlipRef}
          onFlip={handleFlip}
        >
          <PageCover imageSource="/images/innerwheel/coverpage.png"></PageCover>
          {pages.map((page, index) => {
            const Component = React.lazy(() => import(`./${page.component}`));
            return (
              <Page
                number={page.pageNumber}
                subbgimg={page.subbgimg}
                backgroundImage={page.backgroundImage}
                key={index}
              >
                <div id={`page-${index}`}>
                  <React.Suspense fallback={<div>Loading...</div>}>
                    <Component {...page.data} />
                  </React.Suspense>
                </div>
              </Page>
            );
          })}
          <PageCover imageSource="/images/innerwheel/backpage.png"></PageCover>
        </HTMLFlipBook>
        {/* <button onClick={downloadPdf}>Download as PDF</button> */}
        <div className="sidebar">
          <button
            className="share-button rounded-circle"
            onClick={toggleShareOptions}
          >
            <i className="fas fa-share"></i>
          </button>
          {showShareOptions && (
            <div className="share-options">
              <button onClick={shareViaEmail}>
                <i className="fas fa-envelope"></i>
              </button>
              <button onClick={shareOnFacebook}>
                <i className="fab fa-facebook"></i>
              </button>
              <button onClick={shareOnWhatsApp}>
                <i className="fab fa-whatsapp"></i>
              </button>
              <button onClick={copyLinkToClipboard}>
                <i className="fas fa-copy"></i>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyBook;
