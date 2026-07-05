import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    title: 'Discovery & Strategy',
    description: "We start by deeply understanding your goals, target audience, and brand identity. This foundational phase sets the direction for the entire project.",
    number: '01',
    color: '#ff3b30'
  },
  {
    title: 'Design & Prototyping',
    description: "Our team crafts wireframes and high-fidelity interactive prototypes. We iterate based on your feedback until the user experience is flawless.",
    number: '02',
    color: '#4f46e5'
  },
  {
    title: 'Development & Engineering',
    description: "We write clean, scalable code using modern web technologies to bring the designs to life, ensuring peak performance and accessibility.",
    number: '03',
    color: '#10b981'
  },
  {
    title: 'Testing & Launch',
    description: "Rigorous quality assurance across devices and browsers guarantees a smooth launch. We then deploy your project and monitor its performance.",
    number: '04',
    color: '#f59e0b'
  }
];

export default function ScrollStackCards() {
  return (
    <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto', paddingBottom: '20vh' }}>
      {steps.map((step, index) => {
        // Calculate dynamic stickiness top value so they stack visibly
        const topOffset = 150 + index * 40;
        
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'sticky',
              top: `${topOffset}px`,
              marginBottom: '10vh', // Creates the scrolling space between cards
              backgroundColor: '#111',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '2rem',
              padding: '4rem',
              boxShadow: '0 -20px 40px rgba(0,0,0,0.5)', // Casts shadow on the card below it
              zIndex: index, // Ensure natural stacking order
              transformOrigin: 'top center'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ maxWidth: '80%' }}>
                <h3 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: 800 }}>{step.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', lineHeight: 1.6 }}>
                  {step.description}
                </p>
              </div>
              <div style={{ 
                fontSize: '5rem', 
                fontWeight: 900, 
                color: step.color,
                opacity: 0.2,
                lineHeight: 0.8
              }}>
                {step.number}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
