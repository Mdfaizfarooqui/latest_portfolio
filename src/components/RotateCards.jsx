import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import internshipImg from '../assets/internship_portal.png';
import saasImg from '../assets/saas_invoice.png';
import carImg from '../assets/car_selling_ui.png';
import aiImg from '../assets/ai_election.png';

const projects = [
  {
    id: 1,
    title: 'Internship Portal',
    description: 'A comprehensive platform with an integrated resume builder connecting students to top career opportunities.',
    image: internshipImg,
    color: '#3b82f6'
  },
  {
    id: 2,
    title: 'SaaS Invoice Maker',
    description: 'A streamlined B2B invoicing solution for generating, tracking, and managing professional invoices.',
    image: saasImg,
    color: '#10b981'
  },
  {
    id: 3,
    title: 'Car Selling UI/UX',
    description: 'Premium automotive marketplace interface designed for high conversion and immersive 3D browsing.',
    image: carImg,
    color: '#ef4444'
  },
  {
    id: 4,
    title: 'AI Election Assistant',
    description: 'An AI-powered application delivering real-time data analysis, predictive insights, and automated analytics.',
    image: aiImg,
    color: '#8b5cf6'
  }
];

export default function RotateCards() {
  const [cards, setCards] = useState(projects);

  const handleRotate = () => {
    setCards((prevCards) => {
      const newCards = [...prevCards];
      const firstCard = newCards.shift();
      newCards.push(firstCard);
      return newCards;
    });
  };

  const activeCard = cards[0];

  return (
    <div style={{ 
      width: '100%', 
      display: 'grid', 
      gridTemplateColumns: '1fr 1fr', 
      gap: '4rem',
      alignItems: 'center',
      minHeight: '600px'
    }}>
      
      {/* Left Column: Rotating Cards (Half Circle) */}
      <div style={{ 
        position: 'relative', 
        height: '500px', 
        display: 'flex', 
        justifyContent: 'flex-end', 
        alignItems: 'center',
        paddingRight: '2rem'
      }}>
        <AnimatePresence mode="popLayout">
          {cards.map((card, index) => {
            const isFront = index === 0;
            // Create a fan/half-circle effect spreading to the left
            const rotateZ = index * -12; // Rotate each card more to the left
            const xOffset = index * -30; // Shift them left
            const yOffset = index * 10;  // Slight drop for arc effect
            const scale = 1 - index * 0.05;
            const zIndex = cards.length - index;

            return (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, x: -100, rotateZ: -30 }}
                animate={{ 
                  opacity: index < 4 ? 1 : 0, 
                  scale: scale,
                  x: xOffset,
                  y: yOffset,
                  rotateZ: rotateZ,
                  zIndex: zIndex
                }}
                exit={{ opacity: 0, scale: 0.8, x: 100, transition: { duration: 0.3 } }}
                transition={{ 
                  type: 'spring', 
                  stiffness: 250, 
                  damping: 25 
                }}
                onClick={isFront ? handleRotate : undefined}
                style={{
                  position: 'absolute',
                  width: '350px',
                  height: '450px',
                  borderRadius: '1.5rem',
                  backgroundColor: '#111',
                  boxShadow: index === 0 ? '0 20px 50px rgba(0,0,0,0.5)' : '-10px 10px 30px rgba(0,0,0,0.3)',
                  overflow: 'hidden',
                  cursor: isFront ? 'pointer' : 'default',
                  border: '1px solid rgba(255,255,255,0.1)',
                  transformOrigin: 'center right' // Anchors the rotation to form a left-sided fan
                }}
              >
                <img 
                  src={card.image} 
                  alt={card.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                
                {/* Click to rotate hint */}
                {isFront && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    style={{
                      position: 'absolute',
                      bottom: '1.5rem',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'rgba(0,0,0,0.6)',
                      backdropFilter: 'blur(10px)',
                      padding: '0.5rem 1rem',
                      borderRadius: '99px',
                      fontSize: '0.875rem',
                      pointerEvents: 'none',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Click to rotate
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Right Column: Card Details */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCard.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div style={{ 
              display: 'inline-block', 
              padding: '0.5rem 1.5rem', 
              backgroundColor: `${activeCard.color}20`, 
              color: activeCard.color,
              borderRadius: '99px',
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1.5rem'
            }}>
              Project {activeCard.id}
            </div>
            <h3 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontWeight: 800, lineHeight: 1.1 }}>
              {activeCard.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: 1.6, maxWidth: '500px' }}>
              {activeCard.description}
            </p>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginTop: '2.5rem',
                padding: '1rem 2.5rem',
                backgroundColor: '#fff',
                color: '#000',
                border: 'none',
                borderRadius: '99px',
                fontSize: '1.1rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              View Case Study
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
