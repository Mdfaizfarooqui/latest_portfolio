import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WebPreload({ children }) {
  const [loading, setLoading] = useState(true);
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    // Prevent scrolling while loading
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    const timer = setInterval(() => {
      setPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 600); // Small pause at 100%
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 2;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [loading]);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            className="preload-container"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0, 
              y: '-100vh',
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
            }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: '#050505',
              zIndex: 99999,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#fff',
              overflow: 'hidden'
            }}
          >
            {/* Background animated gradient */}
            <motion.div 
              style={{
                position: 'absolute',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle at center, rgba(255,59,48,0.15) 0%, transparent 60%)',
                opacity: 0.5
              }}
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />

            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  fontSize: '1.5rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.2em',
                  marginBottom: '2rem',
                  color: 'var(--text-secondary)'
                }}
              >
                Initializing
              </motion.h2>

              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '10px' }}>
                <motion.span 
                  style={{ fontSize: '8vw', fontWeight: 800, fontFamily: 'Outfit', lineHeight: 0.8 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  {Math.min(percentage, 100)}
                </motion.span>
                <span style={{ fontSize: '3vw', fontWeight: 600, paddingBottom: '0.5vw' }}>%</span>
              </div>

              {/* Progress Bar */}
              <motion.div 
                style={{
                  width: '300px',
                  height: '4px',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  marginTop: '3rem',
                  borderRadius: '99px',
                  overflow: 'hidden',
                  margin: '3rem auto 0'
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(percentage, 100)}%` }}
                  transition={{ ease: 'linear', duration: 0.1 }}
                  style={{
                    height: '100%',
                    backgroundColor: '#fff',
                    borderRadius: '99px',
                    boxShadow: '0 0 10px rgba(255,255,255,0.5)'
                  }}
                />
              </motion.div>
            </div>
            
            {/* Split curtain effect on exit */}
            <motion.div 
              style={{ position: 'absolute', top: 0, left: 0, width: '50%', height: '100%', background: '#000', zIndex: -1 }}
              exit={{ x: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
            />
            <motion.div 
              style={{ position: 'absolute', top: 0, right: 0, width: '50%', height: '100%', background: '#000', zIndex: -1 }}
              exit={{ x: '100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {!loading && children}
    </>
  );
}
