import React from 'react';
import { motion } from 'framer-motion';

export default function LiquidImage({ src, alt, width = 300, height = 400 }) {
  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden' }}>
      <motion.img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'grayscale(50%)'
        }}
        initial={{ 
          borderRadius: '50% 50% 50% 50% / 50% 50% 50% 50%' 
        }}
        whileHover={{
          borderRadius: ['50% 50% 50% 50% / 50% 50% 50% 50%', '30% 70% 70% 30% / 30% 30% 70% 70%', '50% 50% 50% 50% / 50% 50% 50% 50%'],
          scale: 1.1,
          filter: 'grayscale(0%)'
        }}
        transition={{
          borderRadius: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          },
          scale: { duration: 0.5 },
          filter: { duration: 0.5 }
        }}
      />
    </div>
  );
}
