import React from "react";
import myPhoto from "../assets/kani2.jpg";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div 
        className="hero-container"
        data-aos="fade-up"
        data-aos-duration="1200"
      >

        {/* LEFT TEXT */}
        <div 
          className="hero-left"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          <h1 className="hero-title">
            Hi, I'm <span className="name-highlight">Kanimozhi Ravi</span>
          </h1>

          <h2 className="hero-subtitle">Frontend Developer (React)</h2>

          <p className="hero-desc">
            I create clean, modern, and responsive websites using React, JavaScript,
            Redux, Bootstrap, and Tailwind. I focus on beautiful UI and smooth UX.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary" data-aos="zoom-in" data-aos-delay="300">
              View My Work
            </a>
            <a href="#contact" className="btn-outline" data-aos="zoom-in" data-aos-delay="400">
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div 
          className="hero-right"
          data-aos="fade-left"
          data-aos-delay="300"
        >
          <div className="hero-image-wrapper">
            <img src={myPhoto} alt="profile" className="hero-image" />
          </div>
        </div>

      </div>
    </section>
  );
}
