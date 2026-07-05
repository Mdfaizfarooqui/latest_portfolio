import React from 'react';
import { motion } from 'framer-motion';

const educationData = [
  {
    id: 1,
    year: '2024 - 2027',
    degree: 'Bachelor of Vocation in Software Development',
    institution: 'Laxmi Institue of Technology',
    description: 'Specialized in Human-Computer Interaction and Advanced Web Technologies. Graduated with Honors and led the university web development club.'
  },
  {
    id: 2,
    year: '2021 - 2023',
    degree: 'Higher Secondary Education',
    institution: 'Haji A.H Nthani Modern English Higher Secondary School',
  }
];

export default function EducationTimeline() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      {educationData.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15, type: 'spring', damping: 20 }}
          viewport={{ once: true, margin: '-50px' }}
          style={{
            position: 'relative',
            paddingLeft: '3rem',
            paddingBottom: index === educationData.length - 1 ? '0' : '4rem'
          }}
        >
          {/* Timeline Line */}
          {index !== educationData.length - 1 && (
            <div style={{
              position: 'absolute',
              left: '7px',
              top: '30px',
              bottom: 0,
              width: '2px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)'
            }} />
          )}

          {/* Timeline Dot */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: '8px',
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent-color)',
            boxShadow: '0 0 20px var(--accent-color), inset 0 0 5px rgba(255,255,255,0.5)',
            border: '3px solid #111'
          }} />

          {/* Content Card */}
          <motion.div
            whileHover={{ y: -5, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            transition={{ duration: 0.3 }}
            style={{
              padding: '2rem',
              borderRadius: '1.5rem',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            }}
          >
            <span style={{
              display: 'inline-block',
              padding: '0.4rem 1.2rem',
              borderRadius: '2rem',
              backgroundColor: 'rgba(255,255,255,0.1)',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              marginBottom: '1rem',
              color: 'var(--accent-color)'
            }}>
              {item.year}
            </span>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{item.degree}</h3>
            <h4 style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1rem', fontWeight: 500 }}>
              {item.institution}
            </h4>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, fontSize: '1.05rem' }}>
              {item.description}
            </p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
