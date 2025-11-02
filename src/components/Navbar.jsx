import React, { useState } from "react";
import "../styles/navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>

      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`mobile-menu ${isOpen ? "active" : ""}`}>
        <a href="/" onClick={toggleMenu}>Home</a>
        <a href="/about" onClick={toggleMenu}>About</a>
        <a href="/contact" onClick={toggleMenu}>Contact</a>
      </div>
    </>
  );
};

export default Navbar;
