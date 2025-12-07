import React from "react";
import "./Experience.css";

export default function Experience() {
  const exp = [
    {
      id: "01",
      role: " Junior React Developer",
      company: "Ebrain Technologies",
      duration: "2024 - Present",
      desc: "Built modern web interfaces using React and Redux-Saga for state management.Connected frontend with multiple backend APIs for real-time data.Created editable contact forms and vendor dashboards with inline loaders.Optimized tables with active/inactive tabs and search functionality.Improved overall user experience with intuitive, responsive designs",
      color: "orange",
    },
    // {
    //   id: "02",
    //   role: "Freelance Developer",
    //   company: "Independent Projects",
    //   duration: "2022 - 2024",
    //   desc: "Built 30+ responsive websites, dashboards & UI designs with modern animations & clean components.",
    //   color: "white",
    // },
    // {
    //   id: "03",
    //   role: "Intern - Frontend",
    //   company: "Softserve",
    //   duration: "2021 - 2022",
    //   desc: "Learned React fundamentals, UI structuring, CSS styling & design implementation.",
    //   color: "white",
    // },
  ];

  return (
    <section className="experience-section" id="experience">
      <h2 className="experience-title">My Experience</h2>

      <div className="timeline">
        {exp.map((item, index) => (
          <div className="timeline-item" key={index} data-aos="fade-up" data-aos-delay={index * 150}>
            
            {/* Number Dot */}
            <span className="timeline-dot">{item.id}</span>

            {/* Timeline Card */}
            <div className="timeline-card">
              <h3 className="timeline-role">{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p className="timeline-date">{item.duration}</p>
              <p className="timeline-desc">{item.desc}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
