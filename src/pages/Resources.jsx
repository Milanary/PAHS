import React from 'react';
import { Download, ExternalLink, Filter, Search } from 'lucide-react';
import TrainingResources from '../components/TrainingResources';

const ResourcesPage = () => {
  const topics = [
    {
      title: 'Clinical Protocols',
      docs: [
        { name: 'PAHS Palliative Care Guidelines 2026', type: 'PDF', size: '2.4 MB' },
        { name: 'Opioid Management Safety Protocol', type: 'PDF', size: '1.2 MB' },
        { name: 'Wound Care for Advanced Illness', type: 'DOCX', size: '800 KB' }
      ]
    },
    {
      title: 'Field Worker Toolkits',
      docs: [
        { name: 'SPICT™ Nepal Adaptation Tool', type: 'PDF', size: '3.1 MB' },
        { name: 'FCHV Home Care Visual Guide', type: 'PDF', size: '5.4 MB' }
      ]
    }
  ];

  return (
    <div className="container fade-up" style={{ padding: '100px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
        <div>
          <h1 style={{ marginBottom: '16px' }}>Resource Library</h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px' }}>
            A granular database of clinical guidelines, toolkits, and publications 
            for the community-oriented palliative care practitioner.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '16px' }}>
           <div style={searchBar}>
             <Search size={18} />
             <input type="text" placeholder="Search guidelines..." style={inputStyle} />
           </div>
           <button className="btn btn-outline" style={{ padding: '10px 16px' }}><Filter size={18} /></button>
        </div>
      </div>

      <div style={resourceGrid}>
        {topics.map((topic, i) => (
          <div key={i}>
            <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={topicDot}></div> {topic.title}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {topic.docs.map((doc, idx) => (
                <div key={idx} className="card" style={docCard}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={fileIcon}>
                      <img 
                        src={`https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=100&h=100`} 
                        alt="Document" 
                        style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} 
                      />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>{doc.name}</h4>
                      <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>{doc.type} • {doc.size}</span>
                    </div>
                  </div>
                  <button className="btn btn-outline" style={downloadBtn}>
                    Download <Download size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '100px' }}>
         <TrainingResources />
      </div>
    </div>
  );
};

const resourceGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' };
const topicDot = { width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' };
const docCard = { 
  padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  borderRadius: '16px'
};
const fileIcon = { padding: '10px', background: 'var(--bg-subtle)', borderRadius: '10px', color: 'var(--primary)' };
const downloadBtn = { padding: '8px 16px', fontSize: '0.8rem' };

const searchBar = {
    display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px',
    background: 'white', border: '1px solid var(--border)', borderRadius: '12px',
    width: '300px'
};

const inputStyle = { border: 'none', outline: 'none', width: '100%', fontSize: '0.9rem', height: '44px' };

export default ResourcesPage;
