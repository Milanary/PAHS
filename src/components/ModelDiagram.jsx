import React, { useState } from 'react';
import { Cross, Stethoscope, Users, Heart, ArrowRight } from 'lucide-react';

const ModelDiagram = () => {
  const [activeNode, setActiveNode] = useState(null);

  const nodes = [
    {
      id: 1,
      title: 'Specialist Level',
      subtitle: 'Fellows & Physicians',
      icon: <Stethoscope size={24} />,
      roles: ['Expert pain management', 'Opioid rotation', 'Supervision'],
      color: '#0047AB'
    },
    {
      id: 2,
      title: 'Mid-Level',
      subtitle: 'Nurses & Assistants',
      icon: <ActivityIcon />,
      roles: ['Symptom control', 'Home visits', 'Medication guidance'],
      color: '#1E88E5'
    },
    {
      id: 3,
      title: 'Community Level',
      subtitle: 'FCHV Network',
      icon: <Users size={24} />,
      roles: ['Patient screening', 'Social support', 'Basic hygiene'],
      color: '#059669'
    },
    {
      id: 4,
      title: 'Patient & Family',
      subtitle: 'The Care Unit',
      icon: <Heart size={24} />,
      roles: ['Daily comfort', 'Emotional bonding', 'Legacy support'],
      color: '#10B981'
    }
  ];

  return (
    <div style={container}>
      <div style={flowWrapper}>
        {nodes.map((node, i) => (
          <div 
            key={node.id} 
            className="card" 
            style={{
              ...nodeCard,
              borderColor: activeNode === node.id ? node.color : 'var(--border)',
              background: activeNode === node.id ? 'var(--bg-subtle)' : 'white'
            }}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
          >
            <div style={{ ...iconBg, backgroundColor: `${node.color}15`, color: node.color }}>
              {node.icon}
            </div>
            <h3 style={{ marginBottom: '8px' }}>{node.title}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>{node.subtitle}</p>
            
            <ul style={roleList}>
              {node.roles.map((role, idx) => (
                <li key={idx} style={roleItem}>
                  <ArrowRight size={12} color={node.color} /> {role}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

const ActivityIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
    </svg>
);

const container = { padding: '40px 0' };
const flowWrapper = { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' };
const nodeCard = { padding: '32px', cursor: 'pointer' };
const iconBg = { width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' };
const roleList = { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' };
const roleItem = { fontSize: '0.85rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' };

export default ModelDiagram;
