import React from "react";
import "../styles/navbar.css";

const HamburgerMenu = ({ open, setOpen }) => {
  return (
    <div
      className={`hamburger ${open ? "toggle" : ""}`}
      onClick={() => setOpen(!open)}
    >
      <div className="line1"></div>
      <div className="line2"></div>
      <div className="line3"></div>
    </div>
  );
};

export default HamburgerMenu;
