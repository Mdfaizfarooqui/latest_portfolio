import React from 'react';
import { motion } from 'framer-motion';
import CursorTracker from './components/CursorTracker';
import WebPreload from './components/WebPreload';
import ScrollTicker from './components/ScrollTicker';
import CurvedText from './components/CurvedText';
import AnimatedCard from './components/AnimatedCard';
import HangingCard from './components/HangingCard';
import SmartEmailCopy from './components/SmartEmailCopy';
import LiquidImage from './components/LiquidImage';
import ScrollScatter from './components/ScrollScatter';
import ScrollStackCards from './components/ScrollStackCards';
import ServiceHoverReveal from './components/ServiceHoverReveal';
import RotateCards from './components/RotateCards';
import DiagonalScrollFade from './components/DiagonalScrollFade';
import ContactUIForm from './components/ContactUIForm';
import ElasticFooter from './components/ElasticFooter';
import RevealNavigation from './components/RevealNavigation';
import DraggableTags from './components/DraggableTags';
import EducationTimeline from './components/EducationTimeline';
import ImageHoverReveal from './components/ImageHoverReveal';
import heroImage from './assets/hack.png';
import './App.css';

function App() {
  return (
    <WebPreload>
      <CursorTracker />
      <RevealNavigation />
      
      {/* Hero Section */}
      <section id="home" className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
        
        {/* Background Scroll Ticker */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: '100vw', transform: 'translate(-50%, -50%)', zIndex: 0, opacity: 0.05, pointerEvents: 'none' }}>
          <ScrollTicker baseVelocity={-15}>
            <span style={{ fontSize: '15vw', fontWeight: 800, padding: '0 2vw' }}>DEVELOPER</span>
            <span style={{ fontSize: '15vw', fontWeight: 800, padding: '0 2vw', color: 'transparent', WebkitTextStroke: '2px #fff' }}>CREATIVE</span>
          </ScrollTicker>
        </div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}
        >
          <ImageHoverReveal imageSrc={heroImage} altText="Hacker Hero" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.5 }}
          style={{ position: 'relative', zIndex: 2 }}
        >
          <h1 style={{ fontSize: '4rem', marginBottom: '0.5rem', textShadow: '0 4px 20px rgba(0,0,0,0.5)', lineHeight: 1.1 }}>
            I'm Md Faiz <span className="text-gradient">Farooqui</span>
          </h1>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '1.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            Creative Developer
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem auto', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            Building digital experiences with modern web technologies. Bringing design to life through motion and code.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <SmartEmailCopy email="mr.faizfarooqui@gmail.com" />
          </div>
        </motion.div>
        
        {/* Curved Text Decoration */}
        <div style={{ position: 'absolute', right: '5%', top: '20%', opacity: 0.5 }}>
          <CurvedText text="SCROLL TO EXPLORE • SCROLL TO EXPLORE • " size={120} />
        </div>
      </section>

      {/* Infinite Scroll Ticker - Minimal Strip */}
      <div style={{ 
        background: 'var(--accent-color)',
        color: '#000', 
        padding: '0.8rem 0',
        overflow: 'hidden',
      }}>
        <ScrollTicker baseVelocity={-20}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '3rem', paddingRight: '3rem' }}>
            {['CREATIVE DEVELOPER', 'WEBGL ENTHUSIAST', 'REACT SPECIALIST', 'MOTION DESIGNER', 'AVAILABLE FOR WORK'].map((text, i) => (
              <React.Fragment key={i}>
                <span style={{ fontSize: '0.9rem', fontWeight: 800, letterSpacing: '0.15em', whiteSpace: 'nowrap' }}>{text}</span>
                <span style={{ fontSize: '0.8rem' }}>✦</span>
              </React.Fragment>
            ))}
          </div>
        </ScrollTicker>
      </div>

      {/* About Section */}
      <section id="about" className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem', alignItems: 'center' }}>
          
          {/* Left Side: Diagonal Scroll Fade Text */}
          <div>
            <DiagonalScrollFade>
              <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--accent-color)', marginBottom: '1rem' }}>
                About Me
              </h2>
              <h3 style={{ fontSize: '3rem', fontWeight: 600, lineHeight: 1.2, marginBottom: '2rem' }}>
                I craft digital experiences that blend <span style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>aesthetic</span> with <span style={{ fontWeight: 800 }}>performance.</span>
              </h3>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
                With a background in both design and engineering, I bridge the gap between creative vision and technical execution. I believe that motion, layout, and typography are not just decorations—they are essential tools for communication.
              </p>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Currently pushing the boundaries of web experiences using React, Framer Motion, and WebGL.
              </p>
            </DiagonalScrollFade>
          </div>

          {/* Right Side: Hanging Card */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <HangingCard className="glass" style={{ padding: '0', width: '300px', height: '400px', borderRadius: '1.5rem' }}>
              <div style={{ 
                width: '100%', 
                height: '100%', 
                borderRadius: '1.5rem', 
                overflow: 'hidden', 
                position: 'relative',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 100%)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '3rem 2rem 2rem 2rem', // extra top padding for the hanger
                boxShadow: 'inset 0 0 30px rgba(255,255,255,0.03)',
                textAlign: 'left'
              }}>
                {/* Top: Avatar/Logo */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 2 }}>
                  <div style={{ 
                    width: '60px', 
                    height: '60px', 
                    borderRadius: '50%', 
                    background: 'var(--accent-color)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: '#000',
                    fontWeight: 900,
                    fontSize: '1.8rem',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                  }}>
                    F
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', letterSpacing: '0.15em', fontWeight: 600 }}>
                    ID: 001
                  </div>
                </div>

                {/* Middle: Details */}
                <div style={{ zIndex: 2 }}>
                  <h4 style={{ margin: 0, fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}>Md Faiz Farooqui</h4>
                  <p style={{ margin: '0.5rem 0 0 0', color: 'var(--accent-color)', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Creative Developer
                  </p>
                </div>

                {/* Bottom: Contact */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', zIndex: 2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>W.</span>
                    <span style={{ fontWeight: 500, letterSpacing: '0.02em' }}>mdfaiz.dev</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>E.</span>
                    <span style={{ fontWeight: 500, letterSpacing: '0.02em' }}>mr.faizfarooqui@gmail.com</span>
                  </div>
                </div>

                {/* Subtle lighting overlay for 3D effect */}
                <div style={{
                  position: 'absolute',
                  top: '-20%',
                  right: '-30%',
                  width: '250px',
                  height: '250px',
                  background: 'radial-gradient(circle, var(--accent-color) 0%, transparent 60%)',
                  opacity: 0.15,
                  filter: 'blur(30px)',
                  pointerEvents: 'none',
                  zIndex: 1
                }} />
              </div>
            </HangingCard>
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
        <h2 style={{ fontSize: '3.5rem', marginBottom: '4rem', textAlign: 'center' }}>My Services</h2>
        <ServiceHoverReveal />
      </section>

      {/* How It Works Section */}
      <section className="container" style={{ paddingTop: '8rem' }}>
        <h2 style={{ fontSize: '3.5rem', marginBottom: '4rem', textAlign: 'center' }}>How It Works</h2>
        <ScrollStackCards />
      </section>

      {/* Projects Section */}
      <section id="projects" className="container" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
        <h2 style={{ fontSize: '3.5rem', marginBottom: '4rem', textAlign: 'center' }}>My Projects</h2>
        <RotateCards />
      </section>

      {/* Playful Interactive Section */}
      <section style={{ background: '#111', padding: '6rem 0', overflow: 'hidden' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '4rem' }}>Skills</h2>
          
          <div style={{ marginBottom: '2rem' }}>
            <DraggableTags tags={['React', 'Framer Motion', 'WebGL', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Three.js', 'GSAP', 'Node.js', 'UI/UX Design', 'PHP', 'Python', 'Java', 'Figma']} />
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
        <h2 style={{ fontSize: '3.5rem', marginBottom: '4rem', textAlign: 'center' }}>Education</h2>
        <EducationTimeline />
      </section>

      {/* Contact Section */}
      <section id="contact" className="container" style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          {/* Left Side: Context */}
          <div style={{ paddingTop: '2rem' }}>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>Let's work <br/> <span className="text-gradient">together.</span></h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '3rem', maxWidth: '90%' }}>
              I'm currently available for freelance work and exciting new opportunities. Whether you have a project to discuss or just want to say hi, my inbox is always open.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Contact</h4>
                <a href="mailto:mr.faizfarooqui@gmail.com" style={{ fontSize: '1.5rem', fontWeight: 500, textDecoration: 'none', color: '#fff', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-color)'} onMouseOut={(e) => e.target.style.color = '#fff'}>
                  mr.faizfarooqui@gmail.com
                </a>
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-color)', marginBottom: '0.5rem' }}>Socials</h4>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  {['Twitter', 'LinkedIn', 'GitHub', 'Instagram'].map(social => (
                    <a key={social} href="#" style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div>
            <ContactUIForm />
          </div>
        </div>
      </section>

      {/* Elastic Footer */}
      <ElasticFooter />
    </WebPreload>
  );
}

export default App;
