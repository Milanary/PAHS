import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section style={heroSection}>
      {/* Background with Vibrant Duo-tone Gradient */}
      <div style={bgLayer}></div>
      
      <div className="container" style={contentLayout}>
        <div style={textContent}>
          <div className="badge" style={badgeStyle}>PAHS NEPAL ACADEMY</div>
          <h1 style={titleStyle}>
            Advancing <span style={highlightText}>Community-Based</span> <br />
            Palliative Care.
          </h1>
          <p style={subtitleStyle}>
            An integrated public health approach to end-of-life comfort, 
            integrating specialized medical expertise with the strength 
            of local community networks across Nepal.
          </p>
          <div style={btnGroup}>
            <Link to="/model" style={{ textDecoration: 'none' }}>
              <button className="btn-enterprise btn-enterprise-primary" style={primaryBtn}>
                Explore the Model
              </button>
            </Link>
            <Link to="/videos" style={{ textDecoration: 'none' }}>
              <button className="btn-enterprise btn-enterprise-outline" style={outlineBtn}>
                Watch Training
              </button>
            </Link>
          </div>
        </div>

        {/* Floating Feature Visual */}
        <div style={visualContainer}>
          <div style={glassCard}>
            <div style={imageContainer}>
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200" 
                alt="Healthcare Professionals" 
                style={featImage}
              />
            </div>
            {/* Expanded Metrics Grid */}
            <div style={cardStats}>
              <div style={statItem}>
                <div style={statVal}>12k+</div>
                <div style={statLab}>Visits</div>
              </div>
              <div style={statDivider}></div>
              <div style={statItem}>
                <div style={statVal}>450+</div>
                <div style={statLab}>Trained</div>
              </div>
              <div style={statDivider}></div>
              <div style={statItem}>
                <div style={statVal}>18</div>
                <div style={statLab}>Districts</div>
              </div>
              <div style={statDivider}></div>
              <div style={statItem}>
                <div style={statVal}>92%</div>
                <div style={statLab}>Relief</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const heroSection = {
  position: 'relative',
  padding: '60px 0',
  minHeight: '80vh',
  display: 'flex',
  alignItems: 'center',
  overflow: 'hidden',
  backgroundColor: '#fdfdfd'
};

const bgLayer = {
  position: 'absolute',
  top: '-10%',
  right: '-10%',
  width: '60%',
  height: '120%',
  background: 'radial-gradient(circle at center, rgba(13, 148, 136, 0.08) 0%, transparent 70%)',
  zIndex: 0,
  filter: 'blur(100px)'
};

const contentLayout = {
  display: 'grid',
  gridTemplateColumns: '1.2fr 1fr',
  gap: '60px',
  alignItems: 'center',
  position: 'relative',
  zIndex: 1
};

const textContent = {
  maxWidth: '850px'
};

const badgeStyle = {
  background: 'var(--primary-soft)',
  color: 'var(--primary)',
  fontWeight: '800',
  padding: '8px 20px',
  borderRadius: '99px',
  fontSize: '0.75rem',
  marginBottom: '32px',
  border: '1px solid rgba(13, 148, 136, 0.1)'
};

const titleStyle = {
  fontSize: '5rem',
  lineHeight: 1.05,
  color: '#0f172a',
  marginBottom: '28px',
  fontWeight: '900',
  letterSpacing: '-3px'
};

const highlightText = {
  background: 'linear-gradient(135deg, var(--primary) 0%, #6366f1 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const subtitleStyle = {
  fontSize: '1.4rem',
  color: '#475569',
  lineHeight: 1.6,
  marginBottom: '48px',
  maxWidth: '650px'
};

const btnGroup = {
  display: 'flex',
  gap: '24px'
};

const primaryBtn = {
  padding: '20px 40px',
  fontSize: '1.05rem',
  background: '#0f172a',
  color: 'white',
  boxShadow: '0 20px 40px rgba(15, 23, 42, 0.2)'
};

const outlineBtn = {
  padding: '18px 36px',
  fontSize: '1.05rem',
  border: '2px solid #e2e8f0',
  background: 'white',
  color: '#0f172a'
};

const visualContainer = {
  position: 'relative',
  display: 'flex',
  justifyContent: 'center'
};

const glassCard = {
  background: 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(20px)',
  padding: '24px',
  borderRadius: '32px',
  border: '1px solid rgba(255, 255, 255, 0.8)',
  boxShadow: '0 40px 80px rgba(0, 0, 0, 0.1)',
  width: '100%',
  maxWidth: '520px'
};

const imageContainer = {
  width: '100%',
  height: '400px',
  overflow: 'hidden',
  borderRadius: '24px',
  marginBottom: '24px'
};

const featImage = {
  width: '100%',
  height: '100%',
  objectFit: 'cover'
};

const cardStats = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '8px 0'
};

const statItem = {
  textAlign: 'center',
  flex: 1
};

const statVal = {
  fontSize: '1.25rem',
  fontWeight: '800',
  color: '#0f172a'
};

const statLab = {
  fontSize: '0.6rem',
  fontWeight: '700',
  color: '#94a3b8',
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

const statDivider = {
  width: '1px',
  height: '24px',
  background: '#e2e8f0'
};

export default Hero;
