import React, { useEffect, useState } from "react";
import "../style/GoogleAds.css";

const GoogleAds = () => {
  const [showAds, setShowAds] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isAdVisible, setIsAdVisible] = useState(true);

  useEffect(() => {
    fetch("/assets/config.json")
      .then((response) => response.json())
      .then((config) => {
        setShowAds(config.showAds);
      })
      .catch((error) => {
        console.error("Failed to load the configuration:", error);
      });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!showAds) return;

    const script = document.createElement("script");
    script.src =
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1980288183789631";
    script.async = true;
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);
    script.onload = () => {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error("AdSense script error:", e);
      }
    };

    script.onerror = () => {
      console.error("Failed to load the AdSense script.");
    };

    return () => {
      document.body.removeChild(script);
    };
  }, [showAds]);

  const handleCloseAd = () => {
    setIsAdVisible(false);
  };

  if (!showAds || !isAdVisible) return null;

  return (
    <div className={`ads-container ${isMobile ? "mobile" : "desktop"}`}>
      <button className="close-ad-button" onClick={handleCloseAd}>
        &times;
      </button>
      <ins
        className="adsbygoogle"
        style={
          isMobile
            ? { display: "block", width: "120px", height: "90px" }
            : { display: "inline-block", width: "120px", height: "240px" }
        }
        data-ad-client="ca-pub-1980288183789631"
        data-ad-slot={isMobile ? "1577804654" : "2057721770"}
        data-ad-format={isMobile ? "auto" : ""}
        data-full-width-responsive={isMobile ? "true" : "false"}
      ></ins>
    </div>
  );
};

export default GoogleAds;
