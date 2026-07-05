import React, { useState, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

const services = [
  {
    title: 'UI/UX Design',
    description: 'Designing highly intuitive and stunning digital interfaces with a focus on user experience.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'App Development',
    description: 'Building intuitive, high-performance mobile applications that users love to interact with.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Web Development',
    description: 'Crafting robust, scalable, and visually stunning modern web applications.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'SaaS Development',
    description: 'Architecting powerful cloud-based software solutions tailored for business growth.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'IT Consultant',
    description: 'Providing strategic technical guidance to optimize and scale your digital infrastructure.',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop'
  }
];

export default function ServiceHoverReveal() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const containerRef = useRef(null);

  // Springs for smooth cursor following
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIndex(null)}
      style={{ position: 'relative', width: '100%', maxWidth: '1000px', margin: '0 auto', padding: '4rem 0' }}
    >
      {/* Floating Image Reveal */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: '300px',
          height: '400px',
          pointerEvents: 'none',
          zIndex: 10,
          overflow: 'hidden',
          borderRadius: '1rem',
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: hoveredIndex !== null ? 1 : 0, 
          scale: hoveredIndex !== null ? 1 : 0.8,
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {services.map((service, index) => (
          <img
            key={index}
            src={service.image}
            alt={service.title}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: hoveredIndex === index ? 1 : 0,
              transition: 'opacity 0.4s ease',
            }}
          />
        ))}
      </motion.div>

      {/* Services List */}
      <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--surface-border)' }}>
        {services.map((service, index) => (
          <motion.div
            key={index}
            onMouseEnter={() => setHoveredIndex(index)}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '3rem 0',
              borderBottom: '1px solid var(--surface-border)',
              cursor: 'pointer',
              position: 'relative',
              zIndex: 1,
            }}
            initial="rest"
            whileHover="hover"
            animate="rest"
          >
            {/* Title shifting slightly on hover */}
            <motion.h3 
              variants={{
                rest: { x: 0, color: 'var(--text-primary)' },
                hover: { x: 20, color: '#fff' }
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              style={{ fontSize: '3rem', margin: 0, fontWeight: 700 }}
            >
              {service.title}
            </motion.h3>

            {/* Description fading in on hover */}
            <motion.p
              variants={{
                rest: { opacity: 0, x: -20 },
                hover: { opacity: 1, x: 0 }
              }}
              transition={{ duration: 0.3 }}
              style={{
                maxWidth: '300px',
                textAlign: 'right',
                color: 'var(--text-secondary)',
                margin: 0,
                fontSize: '1.1rem'
              }}
            >
              {service.description}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
