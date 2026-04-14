import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header style={headerStyle}>
      <div className="container" style={navContainerStyle}>
        <Link to="/" style={logoLinkStyle}>
          <div style={logoWrapper}>
            <span style={logoTextMain}>PAHS NEPAL</span>
            <span style={logoTextSub}>COMMUNITY PALLIATIVE CARE</span>
          </div>
        </Link>
        
        <nav style={navLinksStyle}>
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/model" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>The Model</NavLink>
          <NavLink to="/videos" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Video Hub</NavLink>
          <NavLink to="/resources" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Resources</NavLink>
          
          <button className="btn-enterprise btn-enterprise-primary" style={ctaButtonStyle}>
            Get Started
          </button>
        </nav>
      </div>
    </header>
  );
};

const headerStyle = {
  position: 'sticky',
  top: 0,
  zIndex: 1000,
  background: 'rgba(255,255,255,0.9)',
  backdropFilter: 'blur(32px)',
  borderBottom: '1px solid var(--slate-200)',
};

const navContainerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  height: '85px',
};

const logoLinkStyle = {
  textDecoration: 'none',
};

const logoWrapper = {
  display: 'flex',
  flexDirection: 'column',
};

const logoTextMain = {
  fontWeight: '900',
  fontSize: '1.4rem',
  color: 'var(--slate-900)',
  letterSpacing: '-1.5px',
  lineHeight: 1,
};

const logoTextSub = {
  fontSize: '0.6rem',
  fontWeight: '800',
  color: 'var(--primary)',
  letterSpacing: '2px',
  textTransform: 'uppercase',
  marginTop: '4px',
};

const navLinksStyle = {
  display: 'flex',
  gap: '40px',
  alignItems: 'center',
};

const ctaButtonStyle = {
  padding: '10px 24px',
  borderRadius: '10px',
  fontSize: '0.85rem',
};

export default Navbar;
