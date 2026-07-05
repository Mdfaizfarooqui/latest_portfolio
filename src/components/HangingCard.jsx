import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

export default function HangingCard({ children, className = '', style = {} }) {
  const x = useMotionValue(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  // Rotate based on x position (swinging effect)
  const rotate = useTransform(x, [-100, 100], [-15, 15]);

  useEffect(() => {
    if (isInView) {
      animate(x, [80, -60, 40, -20, 10, 0], {
        duration: 2.5,
        ease: "easeInOut",
        times: [0, 0.2, 0.4, 0.6, 0.8, 1]
      });
    }
  }, [isInView, x]);

  return (
    <div ref={containerRef} style={{ perspective: 1000, display: 'flex', justifyContent: 'center' }}>
      <motion.div
        className={className}
        style={{
          ...style,
          x,
          rotate,
          transformOrigin: 'top center',
          cursor: 'grab',
        }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.4}
        whileTap={{ cursor: 'grabbing' }}
        transition={{ type: 'spring', stiffness: 200, damping: 10 }}
      >
        {/* Grabbing Strip Handle */}
        <div style={{
          position: 'absolute',
          top: '-16px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          height: '24px',
          borderRadius: '12px',
          backgroundColor: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 5px 15px rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '6px',
          zIndex: 10
        }}>
          {/* Grip Lines */}
          <div style={{ width: '4px', height: '8px', backgroundColor: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
          <div style={{ width: '4px', height: '8px', backgroundColor: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
          <div style={{ width: '4px', height: '8px', backgroundColor: 'rgba(255,255,255,0.4)', borderRadius: '2px' }} />
        </div>
        {children}
      </motion.div>
    </div>
  );
}
