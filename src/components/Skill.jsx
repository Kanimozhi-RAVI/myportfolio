import React from "react";
import "./Skills.css";

export default function Skills() {
  const skillGroups = [
    {
      title: "Frontend Languages",
      items: [
        { name: "HTML5", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "TypeScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" }
      ]
    },

    {
      title: "Libraries & Frameworks",
      items: [
        { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Redux", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
        { name: "Vite", img: "https://vitejs.dev/logo.svg" }
      ]
    },

    {
      title: "Styling Tools",
      items: [
        {
          name: "TailwindCSS",
          img: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg"
        },
        { name: "Bootstrap", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" }
      ]
    },

    {
      title: "Development Tools",
      items: [
        { name: "GitHub", img: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/github.svg" },
        { name: "VS Code", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" }
      ]
    },

    // ⭐ NEW GROUP ADDED — BACKEND ⭐
    {
      title: "Backend & Databases",
      items: [
        {
          name: "Node.js",
          img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
        },
        {
          name: "Express.js",
          img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
        },
        {
          name: "MongoDB",
          img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
        },
        {
          name: "PostgreSQL",
          img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
        }
      ]
    }
  ];

  return (
    <section className="skills-section" id="skills" data-aos="fade-up">
      <h2 className="skills-title" data-aos="zoom-in">Skills & Tools</h2>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div
            className="skill-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 200}
          >
            <h3 className="skill-card-title">{group.title}</h3>

            <div className="skill-icons">
              {group.items.map((item, idx) => (
                <div
                  className="skill-item"
                  key={idx}
                  data-aos="zoom-in"
                  data-aos-delay={idx * 150}
                >
                  <img src={item.img} alt={item.name} />
                  <p>{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="softskills-box"
        data-aos="fade-up"
        data-aos-delay="800"
      >
        <h3>Soft Skills</h3>
        <ul>
          <li>• Team Player</li>
          <li>• Time Management</li>
          <li>• Debugging</li>
          <li>• Good Communication</li>
        </ul>
      </div>
    </section>
  );
}
