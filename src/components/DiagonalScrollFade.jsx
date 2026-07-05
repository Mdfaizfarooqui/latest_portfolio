import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function DiagonalScrollFade({ children }) {
  const ref = useRef(null);
  
  // Track the scroll progress of this specific component
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "center 50%"]
  });

  // Map scroll progress to opacity and diagonal translation (x and y)
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [-50, 0]); // Slide in from the left
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);  // Slide up from the bottom

  return (
    <motion.div 
      ref={ref} 
      style={{ 
        opacity, 
        x, 
        y,
        willChange: 'opacity, transform' 
      }}
    >
      {children}
    </motion.div>
  );
}
