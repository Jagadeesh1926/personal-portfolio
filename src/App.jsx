import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { personalInfo } from './utils/data';

function App() {
  return (
    <>
      {/* Navigation bar */}
      <Navbar />

      <main style={{ minHeight: '100vh' }}>
        {/* Sections */}
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid var(--border-color)',
          background: 'var(--bg-secondary)',
          padding: '3rem 0',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '0.95rem',
        }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
            <span className="text-gradient">&lt;{personalInfo.name} /&gt;</span>
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Built with React, Vite, and custom CSS variables.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
