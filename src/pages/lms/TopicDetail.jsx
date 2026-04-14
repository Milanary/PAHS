import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courseData } from '../../data/courseData';
import { PlayCircle, CheckCircle, FileText, Download, ChevronLeft, BookOpen, Activity } from 'lucide-react';

const TopicDetail = () => {
  const { topicId } = useParams();
  const topic = courseData.topics.find(t => t.id === topicId);
  const [activeSubtopic, setActiveSubtopic] = useState(topic?.subtopics[0]?.id);

  if (!topic) return <div className="container">Topic not found</div>;

  return (
    <div style={lmsLayout}>
      {/* Sidebar: Integrated Curriculum & Resources */}
      <aside style={sidebarStyle}>
        <div style={sidebarHeader}>
          <Link to="/videos" className="nav-link" style={backLink}>
            <ChevronLeft size={16} /> Back to Hub
          </Link>
          <h3 style={sidebarTitle}>{topic.title}</h3>
        </div>
        
        <div style={sidebarScrollArea}>
          <div style={navList}>
            <h4 style={navGroupLabel}>CURRICULUM</h4>
            {topic.subtopics.map((sub, i) => (
              <button 
                key={sub.id}
                onClick={() => setActiveSubtopic(sub.id)}
                style={{
                  ...navItem,
                  backgroundColor: activeSubtopic === sub.id ? 'var(--slate-50)' : 'transparent',
                  borderLeft: activeSubtopic === sub.id ? '4px solid var(--primary)' : '4px solid transparent',
                  color: activeSubtopic === sub.id ? 'var(--slate-900)' : 'var(--slate-500)'
                }}
              >
                <div style={subtopicInfo}>
                  <div style={subtopicTitle}>{i + 1}. {sub.title}</div>
                  <div style={subtopicMeta}>{sub.duration} • Clinical Module</div>
                </div>
                {activeSubtopic === sub.id && <Activity size={14} color="var(--primary)" />}
              </button>
            ))}
          </div>

          <div style={resourceSection}>
             <h4 style={navGroupLabel}>CLINICAL RESOURCES</h4>
             {topic.resources.map((res, i) => (
               <div key={i} style={resItem}>
                 <div style={resIcon}><FileText size={14} /></div>
                 <div style={{ flex: 1 }}>
                   <div style={resTitle}>{res.title}</div>
                   <div style={resMeta}>{res.type} • {res.size}</div>
                 </div>
                 <Download size={14} style={{ cursor: 'pointer', opacity: 0.5 }} />
               </div>
             ))}
          </div>
        </div>
      </aside>

      {/* Main content: Cinematic Player & Details */}
      <main style={mainContent}>
        <div style={videoPlayerArea}>
          <div style={{
            ...videoPlaceholder,
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${topic.thumbnail})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}>
             <div style={playBtnWrapper}>
                <PlayCircle size={64} color="white" fill="rgba(255,255,255,0.2)" />
             </div>
             <div style={playerStatus}>
               <Activity size={16} color="var(--primary)" />
               <span style={{ fontSize: '0.8rem', fontWeight: '800', letterSpacing: '0.5px', color: 'white' }}>
                 NOW PLAYING: {topic.subtopics.find(s => s.id === activeSubtopic)?.title?.toUpperCase()}
               </span>
             </div>
          </div>
        </div>

        <div style={lessonInfo}>
          <div style={lessonHeader}>
            <div style={{ flex: 1, paddingRight: '40px' }}>
              <div className="badge">Lesson In Progress</div>
              <h2 style={{ fontSize: '3rem', marginBottom: '16px' }}>{topic.subtopics.find(s => s.id === activeSubtopic)?.title}</h2>
              <p style={lessonDesc}>
                {topic.subtopics.find(s => s.id === activeSubtopic)?.description}
              </p>
            </div>
            <button className="btn-enterprise btn-enterprise-primary">
              Mark Complete <CheckCircle size={18} />
            </button>
          </div>

          <div style={detailsGrid}>
            <div className="card-premium" style={{ gridColumn: 'span 1' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Module Overview</h3>
              <p style={cardText}>{topic.overview}</p>
              <div style={divider}></div>
              <p style={cardText}>{topic.content}</p>
            </div>
            
            <div className="card-premium" style={{ backgroundColor: 'white' }}>
              <div style={objHeader}>
                <BookOpen size={20} color="var(--primary)" />
                <h4 style={{ margin: 0 }}>Objectives</h4>
              </div>
              <ul style={objList}>
                <li>Identify key indicators for palliative care assessment.</li>
                <li>Understand the clinical escalation pathways.</li>
                <li>Implement core symptom relief protocols.</li>
                <li>Apply institutional safety standards.</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

/* Styles */
const lmsLayout = { display: 'flex', height: '100vh', backgroundColor: '#ffffff', overflow: 'hidden' };

const sidebarStyle = { 
  width: '360px', 
  display: 'flex', 
  flexDirection: 'column', 
  borderRight: '1.5px solid var(--slate-100)',
  backgroundColor: '#ffffff'
};

const sidebarHeader = { padding: '32px 28px', borderBottom: '1px solid var(--slate-50)' };
const sidebarTitle = { fontSize: '1.25rem', marginTop: '20px', fontWeight: '900', lineHeight: 1.2 };
const backLink = { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: '800' };

const sidebarScrollArea = { flex: 1, overflowY: 'auto', padding: '28px' };
const navList = { display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '48px' };
const navGroupLabel = { fontSize: '0.7rem', fontWeight: '900', color: 'var(--slate-300)', letterSpacing: '1.5px', marginBottom: '20px' };

const navItem = {
  display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', 
  borderRadius: '12px', border: 'none', transition: 'var(--transition)', cursor: 'pointer', fontFamily: 'var(--font-body)'
};

const subtopicInfo = { textAlign: 'left' };
const subtopicTitle = { fontWeight: '800', fontSize: '0.85rem', marginBottom: '4px' };
const subtopicMeta = { fontSize: '0.7rem', opacity: 0.6, fontWeight: '600' };

const resourceSection = { borderTop: '1px solid var(--slate-50)', paddingTop: '32px' };
const resItem = { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', padding: '12px', borderRadius: '12px', backgroundColor: 'var(--slate-50)' };
const resIcon = { width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', borderRadius: '8px', color: 'var(--primary)', boxShadow: 'var(--shadow-sm)' };
const resTitle = { fontWeight: '700', fontSize: '0.75rem', marginBottom: '2px' };
const resMeta = { fontSize: '0.65rem', opacity: 0.5 };

const mainContent = { 
  flex: 1, 
  padding: '48px 80px', 
  backgroundColor: '#fcfcfc',
  overflowY: 'auto'
};

const videoPlayerArea = {
  width: '100%',
  aspectRatio: '16 / 9',
  backgroundColor: '#0f172a',
  borderRadius: '32px',
  overflow: 'hidden',
  boxShadow: 'var(--shadow-xl)',
  position: 'relative'
};

const videoPlaceholder = { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' };
const playBtnWrapper = { cursor: 'pointer', transition: 'transform 0.3s' };

const playerStatus = {
  position: 'absolute', bottom: '32px', left: '32px', display: 'flex', alignItems: 'center', 
  gap: '12px', background: 'rgba(0,0,0,0.8)', padding: '12px 24px', borderRadius: '100px',
  backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)'
};

const lessonInfo = { marginTop: '64px' };
const lessonHeader = { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '64px' };
const lessonDesc = { fontSize: '1.15rem', color: 'var(--slate-600)', lineHeight: 1.6 };

const detailsGrid = { display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '40px' };
const cardText = { fontSize: '1rem', color: 'var(--slate-600)', lineHeight: 1.7 };
const divider = { height: '1px', background: 'var(--slate-100)', margin: '24px 0' };

const objHeader = { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' };
const objList = { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.95rem', color: 'var(--slate-600)', padding: 0 };

export default TopicDetail;
