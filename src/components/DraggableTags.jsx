import React, { useRef } from 'react';
import { motion } from 'framer-motion';

export default function DraggableTags({ tags = [] }) {
  const containerRef = useRef(null);

  return (
    <div 
      ref={containerRef} 
      style={{
        width: '100%',
        minHeight: '400px',
        position: 'relative',
        borderRadius: '2rem',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        overflow: 'hidden', // Ensures tags cannot be dragged completely outside visually
        display: 'flex',
        flexWrap: 'wrap',
        alignContent: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        padding: '2rem'
      }}
    >
      {/* Background text hint */}
      <div style={{ 
        position: 'absolute', 
        top: '50%', 
        left: '50%', 
        transform: 'translate(-50%, -50%)', 
        opacity: 0.05, 
        pointerEvents: 'none', 
        textAlign: 'center',
        userSelect: 'none'
      }}>
        <span style={{ fontSize: '8vw', fontWeight: 800, whiteSpace: 'nowrap' }}>DRAG US</span>
      </div>

      {tags.map((tag, i) => {
        // Deterministic pseudo-random rotation between -6 and 6 degrees
        const rotation = (i % 2 === 0 ? 1 : -1) * ((i * 3) % 6 + 2);
        
        return (
          <motion.div
            key={tag}
            drag
            dragConstraints={containerRef}
            dragElastic={0.2}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            whileHover={{ scale: 1.1, cursor: 'grab', backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
            whileDrag={{ scale: 1.15, cursor: 'grabbing', zIndex: 10, backgroundColor: 'var(--accent-color)', color: '#000' }}
            initial={{ opacity: 0, y: 30, rotate: rotation }}
            whileInView={{ opacity: 1, y: 0, rotate: rotation }}
            transition={{ type: 'spring', damping: 20, stiffness: 200, delay: i * 0.05 }}
            viewport={{ once: true }}
            style={{
              padding: '1rem 2rem',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '2rem',
              color: '#fff',
              fontSize: '1.1rem',
              fontWeight: 600,
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              zIndex: 1,
              userSelect: 'none',
              touchAction: 'none' // Important for mobile dragging
            }}
          >
            {tag}
          </motion.div>
        );
      })}
    </div>
  );
}
