import React from "react";
import PropTypes from "prop-types";
import {
  FaEnvelope,
  FaFacebookF,
  FaPhone,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "../style/ContactUs.css"; // Import your custom CSS file

const ContactUs = ({
  pageTitle,
  heading,
  paragraph,
  socialMedia,
  phoneNumber,
  email,
  contactimage,
  contactmapSrc,
  isAkva,
}) => {
  return (
    <div className="contact-us-container">
      <h2
        className={`${
          isAkva ? "contactus text-secondary " : "contactus text-primary"
        }`}
      >{pageTitle}
        {heading}
      </h2>
      <p>{paragraph}</p>
      <div className="social-media-links">
        {socialMedia.map((social, index) => {
          const iconMap = {
            Facebook: <FaFacebookF />,
            Instagram: <FaInstagram />,
            Map: <FaMapMarkerAlt />,
          };

          return (
            <a
              key={index}
              href={social.url}
              className="social-icon"
              target="_blank"
              rel="noopener noreferrer"
            >
              {iconMap[social.platform]}
            </a>
          );
        })}
      </div>
      <div className="contact-info">
        <p>
          <strong>
            <FaPhone />
          </strong>{" "}
          {phoneNumber}
        </p>
        <p>
          <strong>
            <FaEnvelope />
          </strong>{" "}
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
      {contactimage ? (
        <div className="contact-image">
          <img
            src={contactimage.src}
            alt={contactimage.alt}
            className="contactus-img-fluid"
          />
        </div>
      ) : contactmapSrc ? (
        <div className="contact-map">
          <iframe
            src={contactmapSrc}
            width="300"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      ) : null}
    </div>
  );
};

ContactUs.propTypes = {
  heading: PropTypes.string.isRequired,
  paragraph: PropTypes.string.isRequired,
  socialMedia: PropTypes.arrayOf(
    PropTypes.shape({
      platform: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    })
  ).isRequired,
  phoneNumber: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  contactimage: PropTypes.shape({
    src: PropTypes.string,
    alt: PropTypes.string,
  }),
  contactmapSrc: PropTypes.string,
};

export default ContactUs;
