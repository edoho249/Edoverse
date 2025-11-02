import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import "../styles/header.css";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="navbar">
       
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="ENN Logo" />
          </Link>
        </div>

        <Navbar />
      </div>
    </header>
  );
};

export default Header;
