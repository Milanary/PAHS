import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Heart, ExternalLink, Share2, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={footerStyle}>
      {/* Footer Top: Impact/CTA */}
      <div className="container" style={footerTop}>
        <div style={ctaBox}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={ctaIcon}><Heart size={24} /></div>
            <div>
              <h3 style={{ color: 'var(--slate-900)', marginBottom: '4px' }}>Join the Clinical Network</h3>
              <p style={{ color: 'var(--slate-500)', fontSize: '0.9rem' }}>Stay updated on the latest palliative care protocols and training events in Nepal.</p>
            </div>
          </div>
          <div style={subscribeInput}>
            <input type="text" placeholder="Enter your email" style={inputStyle} />
            <button style={subscribeBtn}>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="container">
        <div style={footerGrid}>
          {/* Brand Column */}
          <div style={brandCol}>
            <div style={logoWrapper}>
              <span style={logoMain}>PAHS NEPAL</span>
              <span style={logoSub}>COMMUNITY PALLIATIVE CARE</span>
            </div>
            <p style={brandDesc}>
              Department of General Practice & Emergency Medicine (GPEM). 
              Patan Academy of Health Sciences. Advancing institutional 
              excellence in hospice and community-based palliative care.
            </p>
            <div style={socialLinks}>
              <SocialIcon icon={<Globe size={18} />} />
              <SocialIcon icon={<Globe size={18} />} />
              <SocialIcon icon={<Globe size={18} />} />
              <SocialIcon icon={<Share2 size={18} />} />
            </div>
          </div>

          {/* Sitemap Column */}
          <div>
            <h4 style={colTitle}>Explore</h4>
            <ul style={linkList}>
              <li><Link to="/" style={footerNavLink}>Home</Link></li>
              <li><Link to="/model" style={footerNavLink}>Hospice Model</Link></li>
              <li><Link to="/videos" style={footerNavLink}>Training Hub</Link></li>
              <li><Link to="/resources" style={footerNavLink}>Document Library</Link></li>
              <li><span style={footerNavLink}>News & Events</span></li>
            </ul>
          </div>

          {/* Clinical Column */}
          <div>
            <h4 style={colTitle}>Clinical Resources</h4>
            <ul style={linkList}>
              <li><span style={footerNavLink}>SPICT™ Tool Nepal</span></li>
              <li><span style={footerNavLink}>WHO Analgesic Ladder</span></li>
              <li><span style={footerNavLink}>Symptom Management</span></li>
              <li><span style={footerNavLink}>Home Care Toolkit</span></li>
              <li><span style={footerNavLink}>Opioid Safety Guide</span></li>
            </ul>
          </div>

          {/* Institutional Column */}
          <div>
            <h4 style={colTitle}>Institutional</h4>
            <ul style={linkList}>
              <li><span style={footerNavLink}>PG Fellowship Program</span></li>
              <li><span style={footerNavLink}>Medical Student Electives</span></li>
              <li><span style={footerNavLink}>PAHS Main Website</span></li>
              <li><span style={footerNavLink}>Academic Calendar</span></li>
              <li><span style={footerNavLink}>Research Publications</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Contact & Legal */}
        <div style={footerBottom}>
          <div style={contactRow}>
            <div style={contactItem}>
              <MapPin size={16} color="var(--primary)" />
              <span>GPO Box 26500, Lagankhel, Lalitpur, Nepal</span>
            </div>
            <div style={contactItem}>
              <Phone size={16} color="var(--primary)" />
              <span>+977-1-5545112, 5545152</span>
            </div>
            <div style={contactItem}>
              <Mail size={16} color="var(--primary)" />
              <span>palliative@pahs.edu.np</span>
            </div>
          </div>
          
          <div style={legalBar}>
            <p>&copy; 2026 Patan Academy of Health Sciences (PAHS). All rights reserved.</p>
            <div style={legalLinks}>
              <span style={legalLink}>Privacy Policy</span>
              <span style={legalLink}>Terms of Use</span>
              <span style={legalLink}>Medical Disclaimer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <div style={socialIconStyle}>
    {icon}
  </div>
);

const footerStyle = {
  backgroundColor: '#0f172a', // Dark theme footer back for contrast
  color: 'white',
  padding: '0 0 40px',
  marginTop: '120px'
};

const footerTop = {
  transform: 'translateY(-50%)',
  marginBottom: '-20px'
};

const ctaBox = {
  background: '#ffffff', // Clean white card for high contrast
  padding: '48px 64px',
  borderRadius: '32px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)', // Stronger shadow for depth
  color: 'var(--slate-900)' // Dark text
};

const ctaIcon = {
  width: '56px',
  height: '56px',
  borderRadius: '16px',
  background: 'var(--primary-soft)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--primary)'
};

const subscribeInput = {
  display: 'flex',
  gap: '12px',
  background: 'var(--slate-50)',
  padding: '8px',
  borderRadius: '16px',
  width: '100%',
  maxWidth: '400px',
  border: '1px solid var(--slate-200)'
};

const inputStyle = {
  flex: 1,
  background: 'transparent',
  border: 'none',
  padding: '0 16px',
  color: 'var(--slate-900)',
  outline: 'none',
  fontSize: '0.95rem'
};

const subscribeBtn = {
  background: 'var(--slate-900)',
  color: 'white',
  border: 'none',
  padding: '12px 24px',
  borderRadius: '10px',
  fontWeight: '800',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

const footerGrid = {
  display: 'grid',
  gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
  gap: '60px',
  padding: '60px 0 80px'
};

const brandCol = {
  maxWidth: '340px'
};

const logoWrapper = {
  display: 'flex',
  flexDirection: 'column',
  marginBottom: '28px'
};

const logoMain = {
  fontWeight: '900',
  fontSize: '1.6rem',
  color: 'white',
  letterSpacing: '-1.5px',
  lineHeight: 1
};

const logoSub = {
  fontSize: '0.65rem',
  fontWeight: '800',
  color: 'var(--primary)',
  letterSpacing: '1.5px',
  textTransform: 'uppercase',
  marginTop: '6px'
};

const brandDesc = {
  fontSize: '0.95rem',
  color: 'rgba(255,255,255,0.6)',
  lineHeight: 1.7,
  marginBottom: '32px'
};

const socialLinks = {
  display: 'flex',
  gap: '12px'
};

const socialIconStyle = {
  width: '38px',
  height: '38px',
  borderRadius: '12px',
  backgroundColor: 'rgba(255,255,255,0.05)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'rgba(255,255,255,0.8)',
  cursor: 'pointer',
  border: '1px solid rgba(255,255,255,0.1)',
  transition: 'all 0.3s ease'
};

const colTitle = {
  fontSize: '0.9rem',
  fontWeight: '900',
  color: 'white',
  marginBottom: '32px',
  textTransform: 'uppercase',
  letterSpacing: '1.5px'
};

const linkList = {
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px'
};

const footerNavLink = {
  textDecoration: 'none',
  color: 'rgba(255,255,255,0.5)',
  fontSize: '0.95rem',
  fontWeight: '600',
  transition: 'color 0.3s ease'
};

const footerBottom = {
  borderTop: '1px solid rgba(255,255,255,0.05)',
  paddingTop: '40px'
};

const contactRow = {
  display: 'flex',
  justifyContent: 'center',
  gap: '60px',
  marginBottom: '40px'
};

const contactItem = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  color: 'rgba(255,255,255,0.6)',
  fontSize: '0.95rem'
};

const legalBar = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '0.8rem',
  color: 'rgba(255,255,255,0.3)'
};

const legalLinks = {
  display: 'flex',
  gap: '32px'
};

const legalLink = {
  cursor: 'pointer',
  transition: 'color 0.3s ease'
};

export default Footer;
