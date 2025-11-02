import React from "react";
import "../styles/contact.css";
import l2 from "../assets/images/l2.jpg";

export default function Contact() {
  return (
    <div className="contact">
     
      <section
        className="contact-hero"
        style={{ backgroundImage: `url(${l2})` }}
      >
        <div className="overlay">
          <h1>Contact Us</h1>
          <p>We’d love to hear from you. Reach out today!</p>
        </div>
      </section>

      <section className="contact-section">
        <h2>Get In Touch</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      <section className="contact-details">
        <div className="detail-card">
          <h3>Email</h3>
          <p>support@edoverse.com</p>
        </div>
        <div className="detail-card">
          <h3>Phone</h3>
          <p>+234 800 123 4567</p>
        </div>
        <div className="detail-card">
          <h3>Location</h3>
          <p>Nsukka, Nigeria</p>
        </div>
      </section>

      <section className="contact-socials">
        <h2>Follow Us</h2>
        <div className="social-icons">
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
        </div>
      </section>
    </div>
  );
}
