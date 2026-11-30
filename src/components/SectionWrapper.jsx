import React from 'react';
import { motion } from 'framer-motion';

const SectionWrapper = ({ id, className = '', children, delay = 0 }) => {
  return (
    <section id={id} className={`py-24 md:py-32 overflow-hidden ${className}`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { 
            opacity: 1, 
            y: 0, 
            transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay } 
          } // Custom ease for soft, premium feel
        }}
        className="container mx-auto px-6 md:px-12 max-w-6xl"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
