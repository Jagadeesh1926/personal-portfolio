import React, { useEffect, useState } from 'react';
import { Code, Server, Cpu } from 'lucide-react';
import { skills } from '../utils/data';

export default function Skills() {
  const [animate, setAnimate] = useState(false);

  // Trigger skill bar filling animation on mount
  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="skills" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Technical Expertise</h2>

        <div className="grid-3" style={{ marginTop: '1rem' }}>
          {/* Frontend Card */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  padding: '0.5rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(144, 97, 249, 0.08)',
                  border: '1px solid rgba(144, 97, 249, 0.2)',
                  color: 'var(--accent-purple)',
                  display: 'flex',
                }}
              >
                <Cpu size={22} />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                }}
              >
                AI & Machine Learning
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {skills.aiml.map((skill, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                    <span style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
                    <span style={{ color: 'var(--accent-purple)' }}>{skill.level}%</span>
                  </div>
                  {/* Progress Bar Container */}
                  <div
                    style={{
                      height: '6px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '3px',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    {/* Inner Progress Bar */}
                    <div
                      style={{
                        height: '100%',
                        width: animate ? `${skill.level}%` : '0%',
                        background: 'linear-gradient(to right, var(--accent-purple), var(--accent-cyan))',
                        borderRadius: '3px',
                        transition: 'width 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)',
                        position: 'relative',
                        boxShadow: '0 0 8px rgba(144, 97, 249, 0.5)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Card */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  padding: '0.5rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(6, 182, 212, 0.08)',
                  border: '1px solid rgba(6, 182, 212, 0.2)',
                  color: 'var(--accent-cyan)',
                  display: 'flex',
                }}
              >
                <Code size={22} />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                }}
              >
                Programming & Core CS
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {skills.programming.map((skill, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                    <span style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
                    <span style={{ color: 'var(--accent-cyan)' }}>{skill.level}%</span>
                  </div>
                  <div
                    style={{
                      height: '6px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '3px',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: animate ? `${skill.level}%` : '0%',
                        background: 'linear-gradient(to right, var(--accent-cyan), var(--accent-purple))',
                        borderRadius: '3px',
                        transition: 'width 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)',
                        position: 'relative',
                        boxShadow: '0 0 8px rgba(6, 182, 212, 0.5)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DevOps & Tools Card */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  padding: '0.5rem',
                  borderRadius: '0.5rem',
                  background: 'rgba(236, 72, 153, 0.08)',
                  border: '1px solid rgba(236, 72, 153, 0.2)',
                  color: 'var(--accent-pink)',
                  display: 'flex',
                }}
              >
                <Server size={22} />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                }}
              >
                Frameworks & Tools
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {skills.tools.map((skill, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                    <span style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
                    <span style={{ color: 'var(--accent-pink)' }}>{skill.level}%</span>
                  </div>
                  <div
                    style={{
                      height: '6px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '3px',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: animate ? `${skill.level}%` : '0%',
                        background: 'linear-gradient(to right, var(--accent-pink), var(--accent-purple))',
                        borderRadius: '3px',
                        transition: 'width 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)',
                        position: 'relative',
                        boxShadow: '0 0 8px rgba(236, 72, 153, 0.5)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
