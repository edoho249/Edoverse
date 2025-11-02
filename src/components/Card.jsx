import React from "react";
import { motion } from "framer-motion";
import "../styles/card.css";

const Card = ({ title, description, image }) => {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
};

export default Card;
