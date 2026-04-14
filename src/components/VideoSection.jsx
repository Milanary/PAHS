import React, { useState } from 'react';
import { PlayCircle, FileText, ChevronRight, Lock, BookOpen, Clock } from 'lucide-react';
import specThumb from '/Users/milanaryal/.gemini/antigravity/brain/8bc625e2-2a5f-4626-9d96-127e0d1e7a5d/specialist_thumb_1776157748174.png';
import commThumb from '/Users/milanaryal/.gemini/antigravity/brain/8bc625e2-2a5f-4626-9d96-127e0d1e7a5d/community_thumb_1776157764637.png';

const VideoSection = () => {
  const [activeCategory, setActiveCategory] = useState('Specialists');
  const [expandedTopic, setExpandedTopic] = useState(null);

  const categories = {
    'Specialists': [
      {
        id: 's1',
        title: 'Advanced Pain Management',
        thumbnail: specThumb,
        subtopics: [
          { name: 'WHO Analgesic Ladder in Nepal', duration: '12m', resource: 'Ladder_Guildline.pdf' },
          { name: 'Managing Opioid Side Effects', duration: '15m', resource: 'Opioid_Safety.docx' }
        ]
      },
      {
        id: 's2',
        title: 'Communication & Counseling',
        thumbnail: specThumb,
        subtopics: [
          { name: 'Breaking Bad News Framework', duration: '18m', resource: 'Communication_Protocol.pdf' }
        ]
      }
    ],
    'Community Health': [
      {
        id: 'c1',
        title: 'Early Patient Identification',
        thumbnail: commThumb,
        subtopics: [
          { name: 'Using the SPICT™ Tool', duration: '10m', resource: 'SPICT_Nepal.pdf' },
          { name: 'Psychosocial Support at Home', duration: '12m', resource: 'Home_Care_Guide.pdf' }
        ]
      }
    ]
  };

  return (
    <section style={{ padding: '80px 0' }}>
      <div style={layoutGrid}>
        {/* Sidebar Nav */}
        <div style={sidebarWrapper}>
          <h4 style={sidebarTitle}>Training Categories</h4>
          <div style={sidebarNav}>
            {Object.keys(categories).map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                    ...sidebarItem,
                    backgroundColor: activeCategory === cat ? 'var(--primary-light)' : 'transparent',
                    color: activeCategory === cat ? 'var(--primary-dark)' : 'var(--text-muted)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div style={contentArea}>
          <h2 style={{ marginBottom: '32px' }}>{activeCategory} Training</h2>
          <div style={videoGrid}>
            {categories[activeCategory].map(topic => (
              <div key={topic.id} className="card" style={topicCard}>
                <div style={thumbnailWrapper}>
                  <img src={topic.thumbnail} alt={topic.title} style={thumbnailStyle} />
                  <div style={playOverlay}><PlayCircle size={48} color="white" /></div>
                </div>
                
                <div style={topicDetails}>
                  <h3 style={{ marginBottom: '16px' }}>{topic.title}</h3>
                  
                  <div style={subtopicsWrapper}>
                    {topic.subtopics.map((sub, i) => (
                      <div key={i} style={subtopicItem}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <PlayCircle size={16} color="var(--primary)" />
                          <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{sub.name}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span style={{ fontSize: '0.8rem', opacity: 0.6, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Clock size={12} /> {sub.duration}
                          </span>
                          <a href="#" style={resourceLink}>
                             <FileText size={14} /> Guide
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div style={lockHint}>
                    <Lock size={12} /> Requires Specialist Credentials
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const layoutGrid = { display: 'grid', gridTemplateColumns: '260px 1fr', gap: '60px' };
const sidebarWrapper = { position: 'sticky', top: '120px', height: 'fit-content' };
const sidebarTitle = { fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px', letterSpacing: '1px' };
const sidebarNav = { display: 'flex', flexDirection: 'column', gap: '8px' };
const sidebarItem = {
  padding: '12px 20px', borderRadius: '12px', border: 'none', textAlign: 'left',
  fontWeight: '700', cursor: 'pointer', transition: 'var(--transition)'
};

const contentArea = { flex: 1 };
const videoGrid = { display: 'flex', flexDirection: 'column', gap: '32px' };
const topicCard = { display: 'grid', gridTemplateColumns: '300px 1fr', gap: '32px', padding: '24px' };

const thumbnailWrapper = {
  position: 'relative', height: '200px', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer'
};
const thumbnailStyle = { width: '100%', height: '100%', objectFit: 'cover' };
const playOverlay = {
  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
  background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center',
  opacity: 0, transition: 'var(--transition)'
};
// Add hover to thumbnailWrapper in JSX or use a separate CSS class if needed, but for now I'll just style it.

const topicDetails = { padding: '8px 0' };
const subtopicsWrapper = { display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' };
const subtopicItem = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  paddingBottom: '12px', borderBottom: '1px solid var(--border)'
};

const resourceLink = {
  fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary)',
  display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'underline'
};

const lockHint = {
  display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', 
  color: 'var(--text-muted)', background: 'var(--bg-subtle)', 
  padding: '8px 16px', borderRadius: '8px', width: 'fit-content'
};

export default VideoSection;
