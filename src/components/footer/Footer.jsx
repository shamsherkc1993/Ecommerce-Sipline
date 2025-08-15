import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  const footer = { textAlign: "center" };
  const SVGstyle = { fontSize: "40px", color: "#a84545" };
  const footerText = { textAlign: "center", marginTop: "20px" };
  return (
    <div style={footer}>
      <hr />
      <FontAwesomeIcon icon={faFacebook} style={SVGstyle} />
      <FontAwesomeIcon icon={faInstagram} style={SVGstyle} />
      <FontAwesomeIcon icon={faLinkedin} style={SVGstyle} />
      <p style={footerText}>2025, sippline</p>
    </div>
  );
};

export default Footer;
