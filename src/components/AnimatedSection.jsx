import React from "react";
import { motion } from "framer-motion";
import "../styles/animations.css";

const AnimatedSection = ({ children }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="animated-section"
    >
      {children}
    </motion.section>
  );
};

export default AnimatedSection;
