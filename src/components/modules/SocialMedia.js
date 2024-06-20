import React, { useState, useEffect } from "react";
import {
  FaEnvelope,
  FaFacebookF,
  FaWhatsapp,
  FaCopy,
  FaShareAlt,
  FaArrowCircleLeft,
} from "react-icons/fa";
import "../style/SocialMedia.css";
import Siteconfig from "../data/Siteconfig.json"; // Adjust the path as necessary

const SocialMedia = () => {
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [pageTitle, setPageTitle] = useState("this page");
  const [currentSite, setCurrentSite] = useState(null);

  useEffect(() => {
    const pathname = window.location.pathname;
    const matchedSite = Siteconfig.sites.find((site) =>
      pathname.includes(site.routePath)
    );
    if (matchedSite) {
      setCurrentSite(matchedSite);
      setPageTitle(matchedSite.siteName);
    }
  }, []);

  const shareViaEmail = () => {
    if (!currentSite || !currentSite.emailContent) return;
    const url = window.location.href;
    const subject = encodeURIComponent(currentSite.emailContent.subject);
    const body = encodeURIComponent(`${currentSite.emailContent.body} ${url}`);

    console.log("Email Subject:", subject);
    console.log("Email Body:", body);

    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const shareOnWhatsApp = () => {
    console.log("Attempting to share on WhatsApp...");

    if (!currentSite) {
      console.log("Current site not set.");
      return;
    }

    const url = window.location.href;
    const message = encodeURIComponent(
      `Experience the joy of discovery with ${pageTitle}, brought to you by HappyNapu. Explore the wonder within every page, and share the magic with friends! ${url}`
    );

    console.log("WhatsApp Message:", message);

    window.open(`whatsapp://send?text=${message}`);
  };

  const copyLinkToClipboard = () => {
    const url = window.location.href;
    navigator.clipboard
      .writeText(url)
      .then(() => {
        console.log("Link copied to clipboard:", url);
        alert("Link copied to clipboard!");
      })
      .catch((error) => {
        console.error("Failed to copy:", error);
      });
  };

  const shareOnFacebook = () => {
    const url = window.location.href;
    console.log("Facebook Share URL:", url);

    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      "_blank"
    );
  };

  const toggleShareOptions = () => {
    setShowShareOptions(!showShareOptions);
  };

  const backToIndex = () => {
    if (currentSite && currentSite.backToIndexLink) {
      console.log("Back to Index Link:", currentSite.backToIndexLink);
      window.location.href = currentSite.backToIndexLink;
    }
  };
  return (
    <div className="social-media-share">
      <button
        className="back-to-index"
        onClick={backToIndex}
        title={`Go Back to ${pageTitle} Index`}
      >
        <FaArrowCircleLeft size={24} />
      </button>
      <button
        className="share-button"
        onClick={toggleShareOptions}
        title="Share Link"
      >
        <FaShareAlt size={24} />
      </button>
      <div className={`share-options ${showShareOptions ? "show" : ""}`}>
        <button
          className="share-option email"
          onClick={shareViaEmail}
          title="Share via Email"
        >
          <FaEnvelope size={24} />
        </button>
        <button
          className="share-option facebook"
          onClick={shareOnFacebook}
          title="Share on Facebook"
        >
          <FaFacebookF size={24} />
        </button>
        <button
          className="share-option whatsapp"
          onClick={shareOnWhatsApp}
          title="Share on WhatsApp"
        >
          <FaWhatsapp size={24} />
        </button>
        <button
          className="share-option copy"
          onClick={copyLinkToClipboard}
          title="Copy Link"
        >
          <FaCopy size={24} />
        </button>
      </div>
    </div>
  );
};

export default SocialMedia;
