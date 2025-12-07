import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer 
      className="footer" 
      data-aos="fade-up" 
      data-aos-duration="1200"
    >
      <h3 className="footer-name" data-aos="fade-down">Kanimozhi Ravi</h3>

      <div className="footer-icons">
        <a 
          href="https://github.com/Kanimozhi-RAVI" 
          target="_blank" 
          rel="noreferrer" 
          className="icon github"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <FaGithub />
        </a>

        <a 
          href="https://www.linkedin.com/in/kanimozhi-ravi-628b35257" 
          target="_blank" 
          rel="noreferrer" 
          className="icon linkedin"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <FaLinkedin />
        </a>

        <a 
          href="mailto:mozhi9605@gmail.com" 
          className="icon mail"
          data-aos="zoom-in"
          data-aos-delay="400"
        >
          <FaEnvelope />
        </a>
      </div>

    <p>
        © {new Date().getFullYear()} Kani • All Rights Reserved.
      </p>
    </footer>
  );
}
