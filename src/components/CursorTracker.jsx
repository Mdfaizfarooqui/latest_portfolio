import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorTracker({ 
  showCrosshair = true, 
  showCoordinates = true,
  offsetX = 16,
  offsetY = 16
}) {
  const [isClient, setIsClient] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    setIsClient(true);
    
    // Hide default cursor
    document.body.style.cursor = 'none';
    
    const updateMousePosition = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.body.style.cursor = 'auto';
    };
  }, [cursorX, cursorY]);

  if (!isClient) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999, overflow: 'hidden' }}>
      {showCrosshair && (
        <>
          {/* Horizontal Line */}
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '1px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              y: springY,
            }}
          />
          {/* Vertical Line */}
          <motion.div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '1px',
              height: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              x: springX,
            }}
          />
        </>
      )}
      
      {showCoordinates && (
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            x: springX,
            y: springY,
          }}
        >
          <div
            className="glass"
            style={{
              transform: `translate(${offsetX}px, ${offsetY}px)`,
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '11px',
              fontFamily: 'monospace',
              color: 'rgba(255, 255, 255, 0.8)',
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              whiteSpace: 'nowrap',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}
          >
            <span style={{ minWidth: '40px' }}>X: {Math.round(mousePos.x)}</span>
            <span style={{ opacity: 0.3 }}>|</span>
            <span style={{ minWidth: '40px' }}>Y: {Math.round(mousePos.y)}</span>
          </div>
        </motion.div>
      )}
      
      {/* Custom Mouse Cursor dot */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: '#fff',
          borderRadius: '50%',
          x: cursorX, // use direct motion value for exact tracking
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%'
        }}
      />
    </div>
  );
}
