
import React from "react";
import "../styles/about.css";
import mark from "../assets/images/mark.jpeg";
import sara from "../assets/images/sara.jpeg";
import tom from "../assets/images/tom.jpeg";
import wallpaper from "../assets/images/l3.jpg";

export default function About() {
  return (
    <div className="about">
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${wallpaper})` }}
      >
        <div className="overlay">
          <h1>About Edoverse</h1>
          <p>Discover the vision, mission, and story behind our universe.</p>
        </div>
      </section>

      <section className="about-section">
        <h2>Our Story</h2>
        <p>
          Edoverse started as a dream to create a digital ecosystem where
          creativity, innovation, and technology merge. Our journey has been
          shaped by passion, dedication, and a desire to make an impact.
        </p>
      </section>

     
      <section className="about-cards">
        <div className="card">
          <h3>Our Mission</h3>
          <p>
            To empower creators and innovators with tools, platforms, and
            opportunities that fuel growth and collaboration.
          </p>
        </div>
        <div className="card">
          <h3>Our Vision</h3>
          <p>
            To be the leading hub where technology meets culture, providing a
            sustainable ecosystem for the future.
          </p>
        </div>
      </section>

      <section className="about-team">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src={mark} alt="Mark" />
            <h4>Mark</h4>
            <p>Founder & Visionary</p>
          </div>
          <div className="team-member">
            <img src={sara} alt="Sara" />
            <h4>Sara</h4>
            <p>Head of Strategy</p>
          </div>
          <div className="team-member">
            <img src={tom} alt="Tom" />
            <h4>Top</h4>
            <p>Lead Developer</p>
          </div>
        </div>
      </section>
    </div>
  );
}
