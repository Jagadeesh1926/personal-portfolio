import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, FileText } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../utils/data';

const roles = [
  "Full Stack Software Engineer",
  "React & Next.js Specialist",
  "UI/UX Dev Enthusiast",
  "Problem Solver"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Auto-typing animation effect
  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];

    const tick = () => {
      if (!isDeleting) {
        // Typing
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        setTypingSpeed(100);

        if (displayText === currentFullText) {
          // Pause at full text
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        setTypingSpeed(50);

        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
          return;
        }
      }
    };

    timer = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        paddingTop: '6rem',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Neon Blurs */}
      <div
        className="animate-pulse-slow"
        style={{
          position: 'absolute',
          top: '20%',
          right: '-5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(144, 97, 249, 0.15) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(50px)',
          zIndex: -1,
        }}
      />
      <div
        className="animate-pulse-slow"
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '-10%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(50px)',
          zIndex: -1,
          animationDelay: '4s',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Hero Left Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                background: 'rgba(144, 97, 249, 0.08)',
                border: '1px solid rgba(144, 97, 249, 0.2)',
                alignSelf: 'flex-start',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--accent-cyan)',
                  animation: 'pulse-slow 2s infinite alternate',
                }}
              />
              <span
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--accent-purple)',
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Available for Opportunities
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
              }}
            >
              Hi, I'm <span className="text-gradient">{personalInfo.name}</span>
            </h1>

            {/* Typing Subtitle */}
            <div
              style={{
                minHeight: '40px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <h2
                style={{
                  fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                I am a&nbsp;
                <span className="text-gradient" style={{ fontWeight: 700 }}>
                  {displayText}
                </span>
                <span
                  style={{
                    display: 'inline-block',
                    width: '3px',
                    height: '1.2em',
                    background: 'var(--accent-cyan)',
                    marginLeft: '4px',
                    animation: 'blink 1s step-end infinite',
                  }}
                />
              </h2>
            </div>

            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-secondary)',
                maxWidth: '540px',
                lineHeight: 1.7,
              }}
            >
              {personalInfo.subTitle}
            </p>

            {/* CTAs */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                marginTop: '1rem',
              }}
            >
              <a href="#projects" className="btn btn-primary">
                View My Work
                <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Let's Talk
              </a>
            </div>

            {/* Social Links */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                marginTop: '1.5rem',
              }}
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="social-icon"
              >
                <Github size={22} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="social-icon"
              >
                <Linkedin size={22} />
              </a>
              <a href={`mailto:${personalInfo.email}`} aria-label="Send Email" className="social-icon">
                <Mail size={22} />
              </a>
              <a href={personalInfo.resumeUrl} className="social-icon" aria-label="Resume Document">
                <FileText size={22} />
              </a>
            </div>
          </div>

          {/* Hero Right Visual */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
            }}
            className="hero-visual-container"
          >
            {/* Visual Glass Graphic */}
            <div
              className="glass-card animate-float"
              style={{
                width: 'min(300px, 70vw)',
                height: 'min(300px, 70vw)',
                borderRadius: '2rem',
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
              }}
            >
              {/* Inner glowing circle */}
              <div
                style={{
                  width: '75%',
                  height: '75%',
                  borderRadius: '50%',
                  background: 'var(--accent-grad)',
                  opacity: 0.85,
                  filter: 'blur(2px)',
                  boxShadow: '0 0 30px rgba(144, 97, 249, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '4.5rem',
                  fontWeight: 900,
                }}
              >
                AM
              </div>

              {/* Orbital badges */}
              <div
                className="glass-card"
                style={{
                  position: 'absolute',
                  top: '-15px',
                  right: '-15px',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  border: '1px solid rgba(144, 97, 249, 0.25)',
                }}
              >
                <span style={{ fontSize: '1.25rem' }}>💻</span>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  React
                </span>
              </div>

              <div
                className="glass-card"
                style={{
                  position: 'absolute',
                  bottom: '-15px',
                  left: '-15px',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                }}
              >
                <span style={{ fontSize: '1.25rem' }}>🚀</span>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  Next.js
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          50% { opacity: 0; }
        }
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
            gap: 2rem !important;
          }
        }
        .social-icon {
          color: var(--text-secondary);
          transition: color var(--transition-fast), transform var(--transition-fast);
          display: flex;
          align-items: center;
        }
        .social-icon:hover {
          color: var(--accent-purple);
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
}
