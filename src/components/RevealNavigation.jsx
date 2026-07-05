import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function RevealNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('Home');

  return (
    <header style={{
      position: 'fixed',
      top: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '1200px',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: 'rgba(25, 25, 25, 0.4)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
      borderRadius: '40px',
      padding: '0.5rem 0.5rem 0.5rem 2rem',
      height: '70px',
    }}>
      
      {/* Left Side: Name */}
      <div style={{ 
        fontWeight: 800, 
        fontSize: '1.25rem', 
        letterSpacing: '-0.02em',
        color: '#fff',
      }}>
        Md Faiz Farooqui<span style={{ color: 'var(--accent-color)' }}>.</span>
      </div>

      {/* Right Side: Reveal Menu */}
      <motion.div
        layout
        initial={{ borderRadius: '35px' }}
        animate={{
          width: isOpen ? 'auto' : '60px',
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '60px',
          overflow: 'hidden',
          backgroundColor: isOpen ? 'transparent' : 'rgba(255,255,255,0.05)',
          borderRadius: '30px',
        }}
      >
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="menu-btn"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              onClick={() => setIsOpen(true)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '60px',
                height: '60px',
                padding: 0,
                outline: 'none',
              }}
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
              </svg>
            </motion.button>
          ) : (
            <motion.ul
              key="nav-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              style={{ 
                display: 'flex', 
                gap: '0.2rem', 
                margin: 0, 
                padding: '0 0.5rem', 
                listStyle: 'none',
                alignItems: 'center',
              }}
            >
              {navLinks.map((link) => (
                <li key={link.name} style={{ position: 'relative' }}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setActive(link.name);
                      const target = document.querySelector(link.href);
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    style={{
                      position: 'relative',
                      display: 'block',
                      padding: '0.6rem 1.2rem',
                      color: active === link.name ? '#fff' : 'rgba(255, 255, 255, 0.6)',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      transition: 'color 0.3s ease',
                      zIndex: 1,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {link.name}
                    {active === link.name && (
                      <motion.div
                        layoutId="nav-pill-bg"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          borderRadius: '2rem',
                          zIndex: -1,
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              ))}
              <li style={{ marginLeft: '0.5rem', display: 'flex', alignItems: 'center' }}>
                <motion.button
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    cursor: 'pointer',
                    outline: 'none',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </motion.button>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
