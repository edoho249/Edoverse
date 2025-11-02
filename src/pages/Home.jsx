import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Carousel from "../components/Carousel";
import Card from "../components/Card";
import AnimatedSection from "../components/AnimatedSection";
import {
  Book,
  Code,
  Shield,
  Users,
  Brain,
  PenTool,
  Globe,
  Award,
} from "lucide-react";
import "../styles/home.css";
import markImg from "../assets/images/mark.jpeg";
import saraImg from "../assets/images/sara.jpeg";
import tomImg from "../assets/images/tom.jpeg";
import h1 from "../assets/images/h1.jpg";
import h2 from "../assets/images/h2.jpg";
import h3 from "../assets/images/h3.jpg";
import h4 from "../assets/images/h4.jpg";
import h5 from "../assets/images/h5.jpg";
import h6 from "../assets/images/h6.jpg";
import h7 from "../assets/images/h7.jpg";
import l1 from "../assets/images/l1.jpg";
import quotes from "../data/quotes.json";

export default function Home() {
  const [greeting, setGreeting] = useState("");
  const [quote, setQuote] = useState({ text: "", author: "" });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote({
      text: randomQuote.text,
      author: randomQuote.author || "Unknown",
    });
  }, []);

  const courses = [
    { title: "Web Development", image: h2 },
    { title: "UI/UX Design", image: h3 },
    { title: "AI & Machine Learning", image: h4 },
    { title: "Cybersecurity", image: h1 },
  ];

  const features = [
    { icon: <Book size={40} />, title: "Learning Resources" },
    { icon: <Code size={40} />, title: "Coding Bootcamps" },
    { icon: <Shield size={40} />, title: "Secure Platform" },
    { icon: <Users size={40} />, title: "Community" },
    { icon: <Brain size={40} />, title: "Smart Learning" },
    { icon: <PenTool size={40} />, title: "Creative Design" },
    { icon: <Globe size={40} />, title: "Global Reach" },
    { icon: <Award size={40} />, title: "Certificates" },
  ];

  return (
    <div className="home">
     <motion.section
  className="hero"
  style={{
    backgroundImage: `url(${l1})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
  initial={{ opacity: 0, y: -50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.2 }}
>
  <motion.p
    style={{ 
      color: "#fff", 
      fontSize: "1.5rem", 
      fontWeight: "600", 
      marginBottom: "0.8rem" 
    }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.5, duration: 0.8 }}
  >
    {greeting}, welcome to <span className="brand">Edoverse</span>! 🚀
  </motion.p>

  <motion.p
    style={{ 
      color: "#fff", 
      fontSize: "1.2rem", 
      fontWeight: "600", 
      fontStyle: "italic", 
      marginTop: "0.8rem" 
    }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1, duration: 0.8 }}
  >
    "{quote.text}" — {quote.author}
  </motion.p>

  <motion.button
    className="cta-btn"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1.5, duration: 0.5 }}
  >
    Explore Courses
  </motion.button>
</motion.section>


      <AnimatedSection>
        <h2>Featured Courses</h2>
        <Carousel items={courses} />
      </AnimatedSection>

      <AnimatedSection>
        <h2>Why Choose Edoverse?</h2>
        <div className="card-grid">
          <Card title="Expert Tutors" description="Learn from the best minds." image={h5} />
          <Card title="Flexible Learning" description="Learn at your pace, anytime." image={h6} />
          <Card title="Certification" description="Get recognized for your skills." image={h7} />
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <h2>Explore Edoverse</h2>
        <div className="feature-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="icon">{f.icon}</div>
              <h3>{f.title}</h3>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <h2>What Our Learners Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <img src={markImg} alt="Mark" />
            <p>“Edoverse helped me level up my career!”</p>
            <span>– Mark, Web Developer</span>
          </div>
          <div className="testimonial-card">
            <img src={saraImg} alt="Sara" />
            <p>“The courses are super engaging and interactive.”</p>
            <span>– Sara, UX Designer</span>
          </div>
          <div className="testimonial-card">
            <img src={tomImg} alt="Tom" />
            <p>“I learned so much in such a short time!”</p>
            <span>– Tom, AI Enthusiast</span>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
