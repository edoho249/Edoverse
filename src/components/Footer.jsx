import React from "react";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">

        <div className="footer-column">
          <h3>About ENN</h3>
          <p>
            Edoho News Network (ENN) is your go-to platform for latest updates, 
            insights and innovations. Stay informed with us!
          </p>
        </div>

      
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

      
        <div className="footer-column">
          <h3>Follow Us</h3>
          <ul>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>
      </div>

     
      <div className="footer-bottom">
        © {new Date().getFullYear()} ENN. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
