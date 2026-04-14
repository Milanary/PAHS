import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { courseData } from '../data/courseData';
import { Play, BookOpen, Clock } from 'lucide-react';

const VideoHubPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTopics = activeCategory === "All" 
    ? courseData.topics 
    : courseData.topics.filter(t => t.category === activeCategory);

  return (
    <div className="section-spacing fade-up">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="badge">Academic Resources</div>
          <h1 style={{ marginBottom: '24px' }}>Learning Hub</h1>
          <p style={hubSubtitle}>
            Strategic clinical modules designed for the PAHS Palliative Care Fellowship 
            and community health worker training programs.
          </p>
        </div>

        {/* Category Menu */}
        <div style={categoryMenu}>
          {courseData.categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                ...categoryBtn,
                backgroundColor: activeCategory === cat ? 'var(--slate-900)' : 'white',
                color: activeCategory === cat ? 'white' : 'var(--slate-600)',
                borderColor: activeCategory === cat ? 'var(--slate-900)' : 'var(--slate-200)',
                boxShadow: activeCategory === cat ? 'var(--shadow-lg)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {filteredTopics.map(topic => (
            <div key={topic.id} className="card-premium" style={courseCard}>
              <div style={thumbWrapper}>
                <img src={topic.thumbnail} alt={topic.title} style={thumbImg} />
                <div style={badgeOverlay}>
                  <div className="badge" style={{ backgroundColor: 'white', color: 'var(--slate-900)', fontSize: '0.65rem', margin: 0 }}>
                    {topic.category.toUpperCase()}
                  </div>
                </div>
              </div>
              
              <div style={courseBody}>
                <div style={titleArea}>
                  <h3 style={courseTitle}>{topic.title}</h3>
                  <div style={premiumBadge}>PREMIUM COURSE</div>
                </div>
                
                <p style={overviewText}>
                  {topic.overview}
                </p>
                
                <div style={statsRow}>
                  <div style={statItem}><BookOpen size={16} /> {topic.subtopics.length} Lessons</div>
                  <div style={statItem}><Clock size={16} /> 45m Total</div>
                </div>
                
                <Link to={`/videos/${topic.id}`} className="btn-enterprise btn-enterprise-primary" style={{ width: '100%' }}>
                  Start Learning <Play size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const hubSubtitle = { fontSize: '1.35rem', color: 'var(--slate-500)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 };

const categoryMenu = {
  display: 'flex',
  justifyContent: 'center',
  gap: '12px',
  marginBottom: '80px',
  flexWrap: 'wrap'
};

const categoryBtn = {
  padding: '12px 28px',
  borderRadius: '100px',
  border: '1.5px solid',
  fontSize: '0.85rem',
  fontWeight: '800',
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  fontFamily: 'var(--font-heading)'
};

const courseCard = { 
  padding: '0', 
  display: 'flex', 
  flexDirection: 'column',
  overflow: 'hidden'
};

const thumbWrapper = { 
  position: 'relative', 
  height: '240px', 
  overflow: 'hidden',
  borderBottom: '1.5px solid var(--slate-100)'
};

const thumbImg = { width: '100%', height: '100%', objectFit: 'cover' };
const badgeOverlay = { position: 'absolute', top: '20px', left: '20px' };
const courseBody = { padding: '40px' };
const titleArea = { marginBottom: '16px' };
const courseTitle = { fontSize: '1.5rem', fontWeight: '900', marginBottom: '8px', lineHeight: 1.2 };
const premiumBadge = { fontSize: '0.65rem', fontWeight: '900', color: 'var(--primary)', letterSpacing: '1.5px' };
const overviewText = { color: 'var(--slate-600)', fontSize: '1rem', marginBottom: '32px', lineHeight: 1.6, minHeight: '4.8em' };
const statsRow = { display: 'flex', gap: '24px', padding: '24px 0', borderTop: '1px solid var(--slate-100)', marginBottom: '24px' };
const statItem = { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: '800', color: 'var(--slate-400)' };

export default VideoHubPage;
