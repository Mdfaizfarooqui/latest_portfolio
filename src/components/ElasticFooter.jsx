import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ElasticFooter() {
  const containerRef = useRef(null);

  // Track the scroll progress when the footer enters the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Elastic transforms based on scroll
  const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ['50% 50% 0 0', '0% 0% 0 0']);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        height: '600px',
        width: '100%',
        marginTop: '10rem',
        overflow: 'hidden'
      }}
    >
      <motion.div
        style={{
          scale,
          y,
          opacity,
          borderRadius,
          width: '100%',
          height: '100%',
          backgroundColor: 'var(--accent-color)', // A bright color for impact
          color: '#000',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transformOrigin: 'bottom center',
          padding: '4rem'
        }}
      >
        <h2 style={{ fontSize: '10vw', fontWeight: 900, margin: 0, lineHeight: 0.9, letterSpacing: '-0.05em' }}>
          LET'S
        </h2>
        <h2 style={{ fontSize: '10vw', fontWeight: 900, margin: 0, lineHeight: 0.9, letterSpacing: '-0.05em' }}>
          CONNECT
        </h2>

        <div style={{ marginTop: '4rem', display: 'flex', gap: '3rem' }}>
          <a href="#" style={{ color: '#000', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 600 }}>Twitter</a>
          <a href="#" style={{ color: '#000', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 600 }}>LinkedIn</a>
          <a href="#" style={{ color: '#000', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 600 }}>GitHub</a>
        </div>

        <p style={{ marginTop: 'auto', fontWeight: 500, fontSize: '1.1rem' }}>
          © {new Date().getFullYear()} Md Faiz Farooqui Portfolio. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
