import React from "react";
import "./Projects.css";

// Import your project images
import vendorImg from "../assets/vendor.png";
import weatherImg from "../assets/weather.png";
import loginImg from "../assets/reg.png";

export default function Projects() {
  const projectList = [
    {
      title: "Vendor Management System",
      desc: "React + Redux-Saga based Vendor CRUD system with validation, filtering, contact management and API integration.",
      code: "https://github.com/Kanimozhi-RAVI/Hastin-task",
      demo: "#",
      img: vendorImg
    },
    {
      title: "Weather App",
      desc: "Modern weather UI with OpenWeather API, live temperature, humidity, wind speed & dynamic icons.",
      code: "https://github.com/Kanimozhi-RAVI/Weather_now",
      demo: "https://weather-now-teal-psi.vercel.app",
      img: weatherImg
    },
    {
      title: "Login & Register UI",
      desc: "Beautiful UI design with validation, transitions, password toggle, reusable components.",
      code: "https://github.com/Kanimozhi-RAVI/Registrationform-React--Task",
      demo: "https://redux-task-ta7w.vercel.app/",
      img: loginImg
    }
  ];

  return (
    <section className="projects-section" id="projects" data-aos="fade-up">
      <h2 className="projects-title" data-aos="zoom-in">
        My Projects
      </h2>

      <div className="projects-grid">
        {projectList.map((p, index) => (
          <div
            className="project-card floating-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={200 + index * 200}
          >
            <div className="project-glow"></div>

            {/* Project Image */}
            <div className="project-img-container">
              <img src={p.img} alt={p.title} className="project-img" />
            </div>

            <h3 className="project-name">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>

            <div className="project-buttons">
              {p.code ? (
                <a
                  href={p.code}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-code"
                >
                  View Code
                </a>
              ) : (
                <button className="btn-code disabled" disabled>
                  Code N/A
                </button>
              )}

              {p.demo && p.demo !== "#" ? (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-demo"
                >
                  Live Demo
                </a>
              ) : (
                <button className="btn-demo disabled" disabled>
                  Coming Soon
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
