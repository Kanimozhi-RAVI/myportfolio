import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section 
      className="contact-section" 
      id="contact"
      data-aos="fade-up"
      data-aos-duration="1200"
    >
      <h2 className="contact-title" data-aos="fade-down">Get In Touch</h2>

      <div className="contact-container">

        <form className="contact-form" data-aos="zoom-in" data-aos-delay="200">

          {/* NAME */}
          <div className="input-group" data-aos="fade-right" data-aos-delay="300">
            <input type="text" required />
            <label>Your Name</label>
          </div>

          {/* EMAIL */}
          <div className="input-group" data-aos="fade-right" data-aos-delay="400">
            <input type="email" required />
            <label>Your Email</label>
          </div>

          {/* MESSAGE */}
          <div 
            className="input-group textarea-group" 
            data-aos="fade-right" 
            data-aos-delay="500"
          >
            <textarea rows="5" required></textarea>
            <label>Your Message</label>
          </div>

          {/* BUTTON */}
          <button 
            type="submit" 
            className="contact-btn"
            data-aos="zoom-in"
            data-aos-delay="600"
          >
            <span>Send Message</span>
          </button>

        </form>
      </div>
    </section>
  );
}
