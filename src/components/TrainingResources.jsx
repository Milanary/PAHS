import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Book, Users, Award, FileText } from 'lucide-react';

const TrainingResources = () => {
  const resources = [
    {
      category: 'CLINICAL TOOL',
      title: 'SPICT™ Tool (Nepal)',
      description: 'Supportive & Palliative Care Indicators Tool adapted for the Nepalese context. Identifying patients with unmet palliative needs.',
      icon: <FileText size={20} />,
      color: '#0D9488'
    },
    {
      category: 'ACADEMIC',
      title: 'Post-Graduate Fellowship',
      description: 'Specialist physicians training at PAHS to lead palliative care development across Nepal.',
      icon: <Award size={20} />,
      color: '#6366F1'
    },
    {
      category: 'TRAINING',
      title: 'MHW Training Modules',
      description: 'Localized training for Health Assistants and Nurses on pain management and end-of-life care.',
      icon: <Book size={20} />,
      color: '#F59E0B'
    },
    {
      category: 'COMMUNITY',
      title: 'Community Toolkit',
      description: 'Bilingual resources for families and FCHVs to support home-based palliative care.',
      icon: <Users size={20} />,
      color: '#EC4899'
    }
  ];

  return (
    <section style={container}>
      <div style={headerRow}>
        <div>
          <h2 style={sectionTitle}>Capacity Building & Resources</h2>
          <p style={sectionSubtitle}>Developing the human workforce necessary to deliver high-quality palliative care across all districts.</p>
        </div>
        <Link to="/resources" style={{ textDecoration: 'none' }}>
           <button className="btn-enterprise btn-enterprise-outline" style={headerBtn}>
             View Full Library <ArrowRight size={16} />
           </button>
        </Link>
      </div>

      <div style={resourceGrid}>
        {resources.map((res, i) => (
          <div key={i} className="card-premium" style={resourceCard}>
            <div style={{ ...iconBg, backgroundColor: `${res.color}10`, color: res.color }}>
              {res.icon}
            </div>
            <div style={categoryBadge}>{res.category}</div>
            <h3 style={cardTitle}>{res.title}</h3>
            <p style={cardDesc}>{res.description}</p>
            <Link to="/resources" style={learnMoreLink}>
              Learn more <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

const container = {
  padding: '80px 0'
};

const headerRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  marginBottom: '64px'
};

const sectionTitle = {
  fontSize: '3rem',
  marginBottom: '16px',
  letterSpacing: '-1.5px'
};

const sectionSubtitle = {
  fontSize: '1.25rem',
  color: 'var(--slate-500)',
  maxWidth: '600px'
};

const headerBtn = {
  padding: '12px 24px',
  borderRadius: '10px'
};

const resourceGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '32px'
};

const resourceCard = {
  padding: '40px 32px',
  display: 'flex',
  flexDirection: 'column',
  height: '100%'
};

const iconBg = {
  width: '48px',
  height: '48px',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '24px'
};

const categoryBadge = {
  fontSize: '0.7rem',
  fontWeight: '800',
  color: 'var(--slate-400)',
  letterSpacing: '1px',
  marginBottom: '12px'
};

const cardTitle = {
  fontSize: '1.35rem',
  marginBottom: '16px',
  lineHeight: 1.3
};

const cardDesc = {
  fontSize: '0.95rem',
  color: 'var(--slate-600)',
  marginBottom: '32px',
  flex: 1
};

const learnMoreLink = {
  fontSize: '0.9rem',
  fontWeight: '700',
  color: 'var(--primary)',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  textDecoration: 'none'
};

export default TrainingResources;
