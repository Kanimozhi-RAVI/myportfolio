import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SEND EMAIL FUNCTION
  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        alert("Message Sent Successfully!");
        setFormData({ user_name: "", user_email: "", message: "" });
      } else {
        alert("Failed to Send Message");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <h2 className="contact-title">Get In Touch</h2>

      <div className="contact-container">
        <form onSubmit={sendEmail} className="contact-form">
          
          <div className="input-group">
            <input
              type="text"
              name="user_name"
              required
              value={formData.user_name}
              onChange={handleChange}
            />
            <label>Your Name</label>
          </div>

          <div className="input-group">
            <input
              type="email"
              name="user_email"
              required
              value={formData.user_email}
              onChange={handleChange}
            />
            <label>Your Email</label>
          </div>

          <div className="input-group textarea-group">
            <textarea
              rows="5"
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
            ></textarea>
            <label>Your Message</label>
          </div>

          <button type="submit" className="contact-btn">
            <span>Send Message</span>
          </button>

        </form>
      </div>
    </section>
  );
}
