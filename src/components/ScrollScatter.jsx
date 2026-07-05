import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollScatter({ children, scatterAmount = 50 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  return (
    <div ref={ref} style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '2rem', padding: '4rem' }}>
      {React.Children.map(children, (child, index) => {
        // Pseudo-random scatter values based on index
        const directionX = index % 2 === 0 ? 1 : -1;
        const directionY = index % 3 === 0 ? 1 : -1;
        
        const x = useTransform(scrollYProgress, [0, 0.5, 1], [directionX * scatterAmount, 0, directionX * -scatterAmount]);
        const y = useTransform(scrollYProgress, [0, 0.5, 1], [directionY * scatterAmount, 0, directionY * -scatterAmount]);
        const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [directionX * 15, 0, directionX * -15]);

        return (
          <motion.div style={{ x, y, rotate }}>
            {child}
          </motion.div>
        );
      })}
    </div>
  );
}
