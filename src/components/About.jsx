import { Award, Zap, Code, ShieldCheck, Languages, Heart } from 'lucide-react';
import { personalInfo } from '../utils/data';

const valueProps = [
  {
    icon: <Code size={20} className="text-gradient" />,
    title: "Clean Architectures",
    desc: "Writing modular, self-documenting code with reusable design patterns."
  },
  {
    icon: <Zap size={20} className="text-gradient" />,
    title: "Performance First",
    desc: "Optimizing code execution, bundle sizes, and fast load times."
  },
  {
    icon: <Award size={20} className="text-gradient" />,
    title: "High Fidelity UI/UX",
    desc: "Crafting beautiful layouts, micro-interactions, and responsive designs."
  },
  {
    icon: <ShieldCheck size={20} className="text-gradient" />,
    title: "Secure & Robust",
    desc: "Ensuring secure data flow, sanitization, and thorough test cases."
  }
];

export default function About() {
  return (
    <section id="about" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="grid-2" style={{ alignItems: 'start', marginTop: '1rem' }}>
          {/* Left Column: Avatar & Stats Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Visual Glass Profile Box */}
            <div
              className="glass-card"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                padding: '2rem',
                borderLeft: '4px solid var(--accent-purple)',
              }}
            >
              <div
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '1.25rem',
                  background: 'var(--accent-grad)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: '#ffffff',
                  boxShadow: '0 8px 24px rgba(144, 97, 249, 0.3)',
                  flexShrink: 0,
                }}
              >
                {personalInfo.name ? personalInfo.name.split(" ").map(n => n[0]).join("") : "GJ"}
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {personalInfo.name}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--accent-cyan)',
                    fontWeight: 600,
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  {personalInfo.title}
                </p>
              </div>
            </div>

            {/* Stats Dashboard Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem',
              }}
            >
              {personalInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.5rem 1rem',
                    textAlign: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '2rem',
                      fontWeight: 800,
                    }}
                    className="text-gradient"
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      fontWeight: 500,
                      marginTop: '0.25rem',
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Bio & Core Values */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-card">
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  marginBottom: '1rem',
                  color: 'var(--text-primary)',
                }}
              >
                My Journey
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: 1.7,
                  fontSize: '1.05rem',
                }}
              >
                {personalInfo.bio}
              </p>
            </div>

            {/* Core Values grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '1rem',
              }}
              className="values-grid"
            >
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '0.5rem',
                }}
              >
                What I Stand For
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '1.25rem',
                }}
              >
                {valueProps.map((prop, idx) => (
                  <div
                    key={idx}
                    className="glass-card"
                    style={{
                      padding: '1.25rem',
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'start',
                    }}
                  >
                    <div
                      style={{
                        padding: '0.5rem',
                        borderRadius: '0.5rem',
                        background: 'rgba(144, 97, 249, 0.06)',
                        border: '1px solid rgba(144, 97, 249, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {prop.icon}
                    </div>
                    <div>
                      <h4
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          marginBottom: '0.25rem',
                        }}
                      >
                        {prop.title}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {prop.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications, Interests, & Languages Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.25rem',
                marginTop: '1rem',
              }}
            >
              {/* Certifications Card */}
              <div className="glass-card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <Award size={18} className="text-gradient" />
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700 }}>Certifications</h4>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {personalInfo.certifications.map((cert, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'start', gap: '0.25rem' }}>
                      <span>•</span> {cert}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Languages Card */}
              <div className="glass-card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <Languages size={18} className="text-gradient" />
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700 }}>Languages</h4>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {personalInfo.languages.map((lang, idx) => (
                    <span key={idx} style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-cyan)', background: 'rgba(6, 182, 212, 0.07)', border: '1px solid rgba(6, 182, 212, 0.15)', padding: '0.2rem 0.5rem', borderRadius: '0.35rem' }}>
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interests Card */}
              <div className="glass-card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <Heart size={18} className="text-gradient" />
                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700 }}>Interests</h4>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {personalInfo.interests.map((interest, idx) => (
                    <span key={idx} style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-purple)', background: 'rgba(144, 97, 249, 0.07)', border: '1px solid rgba(144, 97, 249, 0.15)', padding: '0.2rem 0.5rem', borderRadius: '0.35rem' }}>
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
