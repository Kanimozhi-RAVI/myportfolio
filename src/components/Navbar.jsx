import React, { useState } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setOpen(!open);

  return (
    <nav className={open ? "nav nav-open" : "nav"}>
      <div className="nav-container">

        {/* LOGO */}
        <div className="nav-logo">
          <img src={logo} alt="KR Logo" className="logo-img" />
        </div>

        {/* LINKS */}
        <ul className={open ? "nav-links nav-active" : "nav-links"}>
          <li><a href="#hero" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="#projects" onClick={() => setOpen(false)}>Projects</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>

        {/* HAMBURGER MENU */}
        <div className="nav-toggle" onClick={toggleMenu}>
          <div className={open ? "bar bar1-open" : "bar"}></div>
          <div className={open ? "bar bar2-open" : "bar"}></div>
          <div className={open ? "bar bar3-open" : "bar"}></div>
        </div>

      </div>
    </nav>
  );
}
