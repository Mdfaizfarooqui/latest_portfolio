import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  {
    title: 'Discovery & Strategy',
    description: "We start by deeply understanding your goals, target audience, and brand identity. This foundational phase sets the direction for the entire project.",
    number: '01'
  },
  {
    title: 'Design & Prototyping',
    description: "Our team crafts wireframes and high-fidelity interactive prototypes. We iterate based on your feedback until the user experience is flawless.",
    number: '02'
  },
  {
    title: 'Development & Engineering',
    description: "We write clean, scalable code using modern web technologies to bring the designs to life, ensuring peak performance and accessibility.",
    number: '03'
  },
  {
    title: 'Testing & Launch',
    description: "Rigorous quality assurance across devices and browsers guarantees a smooth launch. We then deploy your project and monitor its performance.",
    number: '04'
  }
];

export default function HowItWorksTimeline() {
  const containerRef = useRef(null);
  
  // Track scroll progress through the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <div ref={containerRef} style={{ position: 'relative', maxWidth: '800px', margin: '0 auto', padding: '4rem 0' }}>
      
      {/* The background vertical line */}
      <div style={{
        position: 'absolute',
        left: '24px',
        top: '4rem',
        bottom: '4rem',
        width: '2px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        zIndex: 0
      }} />

      {/* The animated filled vertical line based on scroll */}
      <motion.div style={{
        position: 'absolute',
        left: '24px',
        top: '4rem',
        bottom: '4rem',
        width: '2px',
        backgroundColor: 'var(--accent-color)',
        transformOrigin: 'top',
        scaleY: scrollYProgress,
        zIndex: 1
      }} />

      {/* Timeline Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
        {steps.map((step, index) => {
          
          // Calculate when each step should activate
          const stepStart = index / steps.length;
          const stepEnd = (index + 0.5) / steps.length;
          
          // Check if scroll has passed this step
          const opacity = useTransform(scrollYProgress, [stepStart, stepEnd], [0.3, 1]);
          const dotScale = useTransform(scrollYProgress, [stepStart, stepEnd], [0.8, 1.2]);
          const dotColor = useTransform(
            scrollYProgress, 
            [stepStart, stepEnd], 
            ['rgba(255,255,255,0.2)', 'var(--accent-color)']
          );

          return (
            <div key={index} style={{ display: 'flex', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
              
              {/* Timeline Dot/Node */}
              <div style={{ position: 'relative', width: '50px', display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
                <motion.div 
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: dotColor,
                    scale: dotScale,
                    border: '4px solid #050505',
                    marginTop: '5px' // Align with text visually
                  }}
                />
              </div>

              {/* Step Content */}
              <motion.div 
                style={{ opacity, paddingLeft: '2rem' }}
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div style={{ fontSize: '1.2rem', color: 'var(--accent-color)', fontWeight: 800, marginBottom: '0.5rem' }}>
                  {step.number}
                </div>
                <h3 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, maxWidth: '500px' }}>
                  {step.description}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
