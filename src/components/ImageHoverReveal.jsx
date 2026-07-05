import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ImageHoverReveal = ({ imageSrc, altText = "Hero Image" }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        cursor: 'pointer'
      }}
    >
      {/* Background Typography Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, letterSpacing: '0em' }}
        animate={{ 
          opacity: isHovered ? 1 : 0, 
          scale: isHovered ? 1.05 : 0.8,
          letterSpacing: isHovered ? '0.05em' : '0em'
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '18vw',
          fontWeight: 900,
          whiteSpace: 'nowrap',
          color: 'transparent',
          WebkitTextStroke: '2px rgba(255, 255, 255, 0.15)',
          zIndex: 0,
          pointerEvents: 'none',
          fontStyle: 'italic',
          textTransform: 'uppercase'
        }}
      >
        HACKER
      </motion.div>

      {/* Main Image */}
      <motion.div
        animate={{
          scale: isHovered ? 1.1 : 1,
          y: isHovered ? -20 : 0
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%',
          height: '120%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          position: 'relative',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      >
        <motion.img
          src={imageSrc}
          alt={altText}
          animate={{
            filter: isHovered 
              ? 'grayscale(0%) brightness(1.1) drop-shadow(0 20px 40px rgba(0,0,0,0.6))' 
              : 'grayscale(100%) brightness(0.8) drop-shadow(0 10px 20px rgba(0,0,0,0.4))'
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            maxHeight: '100%',
            objectFit: 'contain',
            maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            transformOrigin: 'bottom center'
          }}
        />
      </motion.div>
    </div>
  );
};

export default ImageHoverReveal;
