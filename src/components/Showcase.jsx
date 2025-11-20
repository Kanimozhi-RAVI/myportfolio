import React from "react";
import "./Showcase.css";

export default function Showcase() {
  const items = [
    {
      img: "/mnt/data/67ab7608-3e82-416a-9332-b0454836d1a1.png",
      title: "3D Animation",
      desc: "I create interactive and visually stunning 3D concepts that enhance user experience."
    },
    {
      img: "/mnt/data/0cb3215f-688a-476b-95a6-fa3242781223.png",
      title: "Web Design",
      desc: "I design modern UI layouts that convert ideas into beautiful user-focused designs."
    },
    {
      img: "/assets/mobile.jpg",
      title: "Mobile Design",
      desc: "I craft intuitive mobile-first UI with clean layouts and smooth navigation."
    },
    {
      img: "/assets/code.jpg",
      title: "HTML/CSS Development",
      desc: "Pixel-perfect, responsive & cross-browser friendly static UI development."
    },
  ];

  return (
    <section className="showcase-section" id="portfolio">
      <h2 className="section-title">Look at my portfolio</h2>

      <div className="showcase-grid">
        {items.map((item, i) => (
          <div className="showcase-card fade-up" key={i}>
            <img src={item.img} alt={item.title} className="showcase-img" />
            <h3 className="showcase-title">{item.title}</h3>
            <p className="showcase-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
