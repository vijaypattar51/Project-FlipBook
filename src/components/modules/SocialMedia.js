import React, { useState } from "react";
import {
  FaEnvelope,
  FaFacebookF,
  FaWhatsapp,
  FaCopy,
  FaShareAlt,
} from "react-icons/fa";
import "../style/SocialMedia.css";
const SocialMedia = () => {
  const [showShareOptions, setShowShareOptions] = useState(false);

  const shareViaEmail = () => {
    const url = window.location.href;
    const subject = encodeURIComponent("Check out this flipbook");
    const body = encodeURIComponent(
      `Experience the joy of discovery with InnerWheel, brought to you by HappyNapu. Explore the wonder within every page, and share the magic with friends! ${url}`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const shareOnWhatsApp = () => {
    const url = window.location.href;
    const message = encodeURIComponent(
      `Experience the joy of discovery with InnerWheel, brought to you by HappyNapu. Explore the wonder within every page, and share the magic with friends! ${url}`
    );
    window.open(`whatsapp://send?text=${message}`);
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
    <div className={`social-media-share ${showShareOptions ? "show" : ""}`}>
      <button className="share-button" onClick={toggleShareOptions}>
        <FaShareAlt size={24} />
      </button>
      {showShareOptions && (
        <div className="share-options">
          <button className="share-option email" onClick={shareViaEmail}>
            <FaEnvelope size={24} />
          </button>
          <button className="share-option facebook" onClick={shareOnFacebook}>
            <FaFacebookF size={24} />
          </button>
          <button className="share-option whatsapp" onClick={shareOnWhatsApp}>
            <FaWhatsapp size={24} />
          </button>
          <button className="share-option copy" onClick={copyLinkToClipboard}>
            <FaCopy size={24} />
          </button>
        </div>
      )}
    </div>
  );
};

export default SocialMedia;
