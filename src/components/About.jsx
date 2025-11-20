import React from "react";
import myPhoto from "../assets/kani2.jpg";
import "./About.css";

export default function About() {
  return (
    <section className="about-section" id="about" data-aos="fade-up">
      <div className="about-container">

        {/* LEFT - IMAGE */}
        <div
          className="about-left"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <div className="image-wrapper">
            <img src={myPhoto} alt="Kanimozhi" className="about-image" />
          </div>
        </div>

        {/* RIGHT - CONTENT */}
        <div
          className="about-right"
          data-aos="fade-left"
          data-aos-delay="400"
        >
          <h2 className="about-title">
            <span>About</span> <span className="me-text">Me</span>
          </h2>

          <p className="about-text">
            I'm <span className="highlight-name">Kanimozhi Ravi</span>, a passionate
            <b> Frontend Developer</b> with 1 year of hands-on experience.
            I build modern, responsive and user-friendly web applications using
            technologies like React, JavaScript, Redux, Bootstrap, and Tailwind.
          </p>

          <p className="about-text" data-aos="fade-up" data-aos-delay="500">
            I love creating pixel-perfect UI, smooth animations, reusable
            components and fast-performing websites. I’m always learning and 
            improving my skills to deliver the best user experience.
          </p>

          <h3 className="skills-title" data-aos="zoom-in" data-aos-delay="600">
            Skills
          </h3>

          <div className="skills-box">
            {[
              // Frontend
              "React", "JavaScript", "HTML", "CSS",
              "Bootstrap", "TailwindCSS",

              // State / Tools
              "Redux", "Redux-Saga", "API Integration",

              // Backend Newly Added
              "Node.js", "Express.js", "MongoDB", "PostgreSQL"
            ].map((skill, index) => (
              <span
                className="skill-pill"
                key={skill}
                data-aos="fade-up"
                data-aos-delay={700 + index * 100}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
