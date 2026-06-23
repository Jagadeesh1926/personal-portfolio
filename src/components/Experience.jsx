import React, { useState } from 'react';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import { experience, education } from '../utils/data';

export default function Experience() {
  const [activeTab, setActiveTab] = useState('work'); // 'work' or 'education'

  const currentTimeline = activeTab === 'work' ? experience : education;

  return (
    <section id="experience" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Resume & Timeline</h2>

        {/* Interactive Tab Buttons */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '4rem',
          }}
        >
          <button
            onClick={() => setActiveTab('work')}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '0.75rem',
              fontFamily: 'var(--font-heading)',
              fontWeight: 600,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              border: '1px solid var(--border-color)',
              background: activeTab === 'work' ? 'var(--accent-grad)' : 'var(--bg-card)',
              color: activeTab === 'work' ? '#ffffff' : 'var(--text-secondary)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: activeTab === 'work' ? '0 4px 14px 0 rgba(144, 97, 249, 0.25)' : 'none',
            }}
          >
            <Briefcase size={18} />
            Work History
          </button>

          <button
            onClick={() => setActiveTab('education')}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '0.75rem',
              fontFamily: 'var(--font-heading)',
              fontWeight: 600,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              border: '1px solid var(--border-color)',
              background: activeTab === 'education' ? 'var(--accent-grad)' : 'var(--bg-card)',
              color: activeTab === 'education' ? '#ffffff' : 'var(--text-secondary)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: activeTab === 'education' ? '0 4px 14px 0 rgba(144, 97, 249, 0.25)' : 'none',
            }}
          >
            <GraduationCap size={18} />
            Education
          </button>
        </div>

        {/* Timeline Structure */}
        <div
          style={{
            position: 'relative',
            maxWidth: '800px',
            margin: '0 auto',
            paddingLeft: '2rem',
          }}
          className="timeline-container"
        >
          {/* Vertical Timeline Line */}
          <div
            style={{
              position: 'absolute',
              left: '9px',
              top: '8px',
              bottom: '8px',
              width: '2px',
              background: 'linear-gradient(to bottom, var(--accent-purple), var(--accent-cyan))',
              opacity: 0.5,
            }}
          />

          {currentTimeline.map((item, idx) => (
            <div
              key={idx}
              style={{
                position: 'relative',
                marginBottom: '3rem',
              }}
              className="timeline-item"
            >
              {/* Timeline Indicator Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '-31px',
                  top: '6px',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: 'var(--bg-primary)',
                  border: '3px solid var(--accent-purple)',
                  boxShadow: '0 0 10px rgba(144, 97, 249, 0.4)',
                  zIndex: 2,
                }}
                className="timeline-dot"
              />

              {/* Timeline Content Card */}
              <div className="glass-card" style={{ padding: '1.75rem' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'start',
                    gap: '0.75rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {activeTab === 'work' ? item.role : item.degree}
                    </h3>
                    <p
                      style={{
                        fontSize: '1rem',
                        fontWeight: 600,
                        color: 'var(--accent-cyan)',
                        marginTop: '0.15rem',
                      }}
                    >
                      {activeTab === 'work' ? item.company : item.school}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '9999px',
                      border: '1px solid var(--border-color)',
                      fontFamily: 'var(--font-heading)',
                    }}
                  >
                    <Calendar size={14} />
                    {item.period}
                  </div>
                </div>

                {/* Content Details */}
                {activeTab === 'work' ? (
                  <ul
                    style={{
                      paddingLeft: '1.25rem',
                      color: 'var(--text-secondary)',
                      fontSize: '0.95rem',
                      lineHeight: 1.6,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                    }}
                  >
                    {item.description.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                ) : (
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.95rem',
                      lineHeight: 1.6,
                    }}
                  >
                    {item.description}
                  </p>
                )}

                {/* Tech Badges (for work experience) */}
                {activeTab === 'work' && item.tags && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginTop: '1.5rem',
                    }}
                  >
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: 'var(--accent-purple)',
                          background: 'rgba(144, 97, 249, 0.07)',
                          border: '1px solid rgba(144, 97, 249, 0.15)',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '0.35rem',
                          fontFamily: 'var(--font-heading)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
