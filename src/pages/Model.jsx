import React from 'react';
import { Shield, Zap, Activity, Users, Heart, ArrowDown, PhoneCall } from 'lucide-react';

const ModelPage = () => {
  return (
    <div className="fade-up">
      {/* Hero Section */}
      <section className="section-spacing" style={{ backgroundColor: 'white' }}>
        <div className="container">
          <div className="badge">Technical Framework</div>
          <h1 style={{ marginBottom: '24px' }}>The Care Architecture</h1>
          <p style={heroSubtitle}>
            A stratified, community-first approach designed for the unique geographic 
            and clinical landscape of Nepal.
          </p>
        </div>
      </section>

      {/* Stratified Model - Refined Light Design */}
      <section style={{ paddingBottom: '120px', backgroundColor: 'white' }}>
        <div className="container">
          <div style={stratifiedContainer}>
            <HorizontalLayer 
              level="04"
              role="Specialist Level"
              entity="Fellows & Consultants"
              icon={<Shield size={20} />}
              description="Managing 20% of complex cases including advanced symptom distress and malignant complications."
              points={['Expert Pain Management', 'Tele-medicine Support', 'Academic Supervision']}
              accentColor="var(--primary)"
            />
            <LayerConnector />
            <HorizontalLayer 
              level="03"
              role="Mid-Level Provider"
              entity="HAs & Staff Nurses"
              icon={<Activity size={20} />}
              description="The clinical backbone executing protocols and Bridging the gap between hospital and home."
              points={['Medication Titration', 'Symptom Monitoring', 'Rural Outreach']}
              accentColor="var(--primary)"
            />
            <LayerConnector />
            <HorizontalLayer 
              level="02"
              role="Community Network"
              entity="FCHV Infrastructure"
              icon={<Users size={20} />}
              description="Leveraging local presence for early screening and continuous psychosocial bonding."
              points={['SPICT™ Triage', 'Basic Care Support', 'Family Counseling']}
              accentColor="var(--primary)"
            />
            <LayerConnector />
            <HorizontalLayer 
              level="01"
              role="The Care Unit"
              entity="Patient & Family"
              icon={<Heart size={20} />}
              description="Empowered family caregiving as the primary source of daily comfort and dignity."
              points={['Home-based Care', 'Legacy Support', 'Daily Hygiene']}
              accentColor="var(--primary)"
            />
          </div>
        </div>
      </section>

      {/* Patient Journey Section */}
      <section className="section-spacing" style={{ backgroundColor: 'var(--slate-50)', borderTop: '1px solid var(--slate-100)' }}>
        <div className="container">
          <div style={sectionHeaderCenter}>
            <div className="badge">Continuum of Care</div>
            <h2>Integrated Support Cycle</h2>
          </div>
          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            <JourneyItem 
              num="1" 
              title="Identification" 
              desc="SPICT™ screening by local FCHVs in remote households."
            />
            <JourneyItem 
              num="2" 
              title="Assessment" 
              desc="Clinical evaluation by Mid-level providers in local health posts."
            />
            <JourneyItem 
              num="3" 
              title="Optimization" 
              desc="Consultation with PAHS specialists for complex symptom control."
            />
            <JourneyItem 
              num="4" 
              title="Monitoring" 
              desc="Cycle of continuous home-visits and caregiver empowerment."
            />
          </div>
        </div>
      </section>

      {/* Escalation Framework */}
      <section className="section-spacing" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ position: 'relative' }}>
          <div className="grid-2" style={{ gap: '100px', alignItems: 'flex-start' }}>
            <div style={frameworkText}>
              <div className="badge" style={{ background: 'var(--primary)', color: 'white' }}>Protocol</div>
              <h2 style={{ marginBottom: '32px' }}>Clinical Escalation</h2>
              <p style={paragraphMedium}>Establishing clear clinical triggers for moving care from the village to the specialist unit.</p>
              
              <div style={stepList}>
                <StepItem num="L1" title="Symptom Triage" desc="Initial reporting by FCHVs using simplified scales." />
                <StepItem num="L2" title="Medication" desc="Protocol execution by health assistants." />
                <StepItem num="L3" title="Specialist" desc="Direct intervention for malignant complications." />
              </div>
            </div>

            <div style={pillarCard}>
              <h3 style={{ marginBottom: '32px' }}>Operational Pillars</h3>
              <div style={pillarItem}>
                <Zap size={18} color="var(--primary)" />
                <div>
                  <h4 style={{ color: 'var(--slate-900)', marginBottom: '4px' }}>Task Shifting</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>Empowering local workers for 80% of needs.</p>
                </div>
              </div>
              <div style={pillarItem}>
                <PhoneCall size={18} color="var(--primary)" />
                <div>
                  <h4 style={{ color: 'var(--slate-900)', marginBottom: '4px' }}>Tele-Support</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>24/7 specialist links to remote posts.</p>
                </div>
              </div>

              <div style={clinicalNoteRefined}>
                 <p style={{ fontSize: '0.8rem', color: 'var(--slate-400)', fontStyle: 'italic' }}>
                   *All protocols align with WHO Palliative Care Standards.
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* Sub-Components */
const HorizontalLayer = ({ level, role, entity, icon, description, points, accentColor }) => {
  return (
    <div className="card-premium" style={{
      display: 'grid',
      gridTemplateColumns: '0.6fr 1.5fr 1.8fr 1.2fr',
      alignItems: 'center',
      gap: '32px',
      position: 'relative',
      overflow: 'hidden',
      padding: '32px 48px'
    }}>
      {/* Subtle Sidebar Accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        width: '4px',
        backgroundColor: accentColor
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--slate-200)' }}>{level}</div>
        <div style={{ color: 'var(--primary)', background: 'var(--primary-soft)', padding: '10px', borderRadius: '12px' }}>{icon}</div>
      </div>
      <div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '4px', fontWeight: '900' }}>{role}</h3>
        <p style={{ fontSize: '0.7rem', color: 'var(--slate-400)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>{entity}</p>
      </div>
      <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--slate-600)' }}>{description}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {points.map((p, i) => (
          <span key={i} className="badge" style={{ 
            fontSize: '0.65rem', margin: 0, padding: '4px 12px', background: 'var(--slate-50)', color: 'var(--slate-600)', border: '1px solid var(--slate-100)'
          }}>{p}</span>
        ))}
      </div>
    </div>
  );
};

const LayerConnector = () => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0' }}>
    <div style={{ width: '2px', height: '24px', background: 'linear-gradient(to bottom, var(--slate-200), transparent)' }}></div>
  </div>
);

const JourneyItem = ({ num, title, desc }) => (
  <div className="card-premium" style={{ padding: '32px' }}>
    <div style={journeyNum}>{num}</div>
    <h4 style={{ marginBottom: '8px' }}>{title}</h4>
    <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)', lineHeight: '1.6' }}>{desc}</p>
  </div>
);

const StepItem = ({ num, title, desc }) => (
  <div style={{ display: 'flex', gap: '20px', marginBottom: '32px' }}>
    <div style={stepNum}>{num}</div>
    <div>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{title}</h3>
      <p style={{ fontSize: '0.95rem', color: 'var(--slate-500)', lineHeight: 1.5 }}>{desc}</p>
    </div>
  </div>
);

/* Styles */
const heroSubtitle = { fontSize: '1.35rem', color: 'var(--slate-500)', maxWidth: '600px' };
const stratifiedContainer = { display: 'flex', flexDirection: 'column', gap: '0' };
const sectionHeaderCenter = { textAlign: 'center', marginBottom: '80px' };
const journeyNum = { fontSize: '0.8rem', fontWeight: '900', color: 'white', background: 'var(--primary)', padding: '4px 10px', borderRadius: '6px', display: 'inline-block', marginBottom: '16px' };

const frameworkText = { position: 'relative' };
const paragraphMedium = { fontSize: '1.2rem', color: 'var(--slate-500)', marginBottom: '48px', lineHeight: 1.6 };
const stepList = { display: 'flex', flexDirection: 'column' };
const stepNum = { width: '44px', height: '44px', background: 'var(--primary-soft)', color: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: '900', flexShrink: 0 };

const pillarCard = { 
  background: 'white', 
  padding: '64px', 
  borderRadius: '32px', 
  position: 'sticky', top: '120px',
  border: '1.5px solid var(--slate-100)',
  boxShadow: 'var(--shadow-xl)'
};

const pillarItem = { display: 'flex', gap: '20px', marginBottom: '32px' };
const clinicalNoteRefined = { borderTop: '1px solid var(--slate-50)', paddingTop: '32px', marginTop: '16px' };

export default ModelPage;
