import React from 'react';
import PropTypes from 'prop-types';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  FaEnvelope,
  FaFacebookF,
  FaPhone,
  FaInstagram,
  FaMapMarkerAlt
} from "react-icons/fa";
import '../style/ContactUs.css';

const ContactUs = ({ heading, paragraph, socialMedia, phoneNumber, email, contactimage, contactmapSrc }) => {
  return (
    <div className="container mt-5">
      <h4 className="custom-heading">{heading}</h4>
      <p>{paragraph}</p>

      <div className="d-flex justify-content-center mb-3">
        {socialMedia.map((social, index) => {
          const iconMap = {
            'Facebook': <FaFacebookF />,
            'Instagram': <FaInstagram />,
            'Map': <FaMapMarkerAlt />
          };

          return (
            <a key={index} href={social.url} className="mx-2" target="_blank" rel="noopener noreferrer">
              {iconMap[social.platform]}
            </a>
          );
        })}
      </div>

      <div className="text-center mb-3">
        <p><strong><FaPhone /></strong> {phoneNumber}</p>
        <p><strong><FaEnvelope /></strong> <a href={`mailto:${email}`}>{email}</a></p>
      </div>

      {contactimage ? (
        <div className="text-center">
          <img src={contactimage.src} alt={contactimage.alt} className="contactus-img-fluid" />
        </div>
      ) : contactmapSrc ? (
        <div className="text-center">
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
      url: PropTypes.string.isRequired
    })
  ).isRequired,
  phoneNumber: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  contactimage: PropTypes.shape({
    src: PropTypes.string,
    alt: PropTypes.string
  }),
  contactmapSrc: PropTypes.string
};

export default ContactUs;
