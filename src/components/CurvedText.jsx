import React from 'react';
import { motion } from 'framer-motion';

export default function CurvedText({ text, size = 150, spinDuration = 10 }) {
  const radius = size / 2;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <motion.svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        animate={{ rotate: 360 }}
        transition={{ duration: spinDuration, repeat: Infinity, ease: 'linear' }}
      >
        <path
          id="curve"
          d={`
            M ${radius}, ${radius}
            m -${radius - 10}, 0
            a ${radius - 10},${radius - 10} 0 1,1 ${radius * 2 - 20},0
            a ${radius - 10},${radius - 10} 0 1,1 -${radius * 2 - 20},0
          `}
          fill="transparent"
        />
        <text fill="currentColor" fontSize="14" fontWeight="600" letterSpacing="2">
          <textPath href="#curve" startOffset="0%">
            {text}
          </textPath>
        </text>
      </motion.svg>
    </div>
  );
}
