import React from "react";
import "./Projects.css";

export default function Projects() {
  const projectList = [
    {
      title: "Vendor Management System",
      desc: "React + Redux-Saga based Vendor CRUD system with validation, filtering, contact management and API integration.",
      code: "https://github.com/Kanimozhi-RAVI/Hastin-task",
      demo: "#"
    },
    {
      title: "Weather App",
      desc: "Modern weather UI with OpenWeather API, live temperature, humidity, wind speed & dynamic icons.",
      code: "https://github.com/Kanimozhi-RAVI",
      demo: "#"
    },
    {
      title: "Login & Register UI",
      desc: "Beautiful UI design with validation, transitions, password toggle, reusable components.",
      code: "https://github.com/Kanimozhi-RAVI",
      demo: "#"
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
            className="project-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={200 + index * 200}
          >
            <div className="project-glow"></div>

            <h3 className="project-name">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>

            <div className="project-buttons">
              <a href={p.code} target="_blank" className="btn-code">
                View Code
              </a>
              <a href={p.demo} target="_blank" className="btn-demo">
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
