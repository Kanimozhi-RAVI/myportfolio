import React from "react";
import "./Showcase.css";
 import mobile from '../assets/mobile.jpg';
 import webdesign from '../assets/web.avif';
 import htmlandcss from '../assets/htmlandcss.jpg';

export default function Showcase() {
  const items = [
    // {
    //   img:imge,
    //   title: "3D Animation",
    //   desc: "I create interactive and visually stunning 3D concepts that enhance user experience."
    // },
    {
      img:webdesign,
      title: "Web Design",
      desc: "I design modern UI layouts that convert ideas into beautiful user-focused designs."
    },
    {
      img:mobile,
      title: "Mobile Design",
      desc: "I craft intuitive mobile-first UI with clean layouts and smooth navigation."
    },
    {
      img: htmlandcss,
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
