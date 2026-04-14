import React from 'react';
import Hero from '../components/Hero';
import TrainingResources from '../components/TrainingResources';
import { Calendar, ArrowRight } from 'lucide-react';

const NewsSection = () => {
  const newsItems = [
    {
      date: '२०८१ बैशाख १०',
      tag: 'तालिम',
      title: 'गोरखामा सामुदायिक उपशामक केयर तालिम सम्पन्न',
      summary: 'गोरखा जिल्लाका १५ जना स्वास्थ्यकर्मीहरूलाई अन्तिम अवस्थाको हेरचाह र दुखाइ व्यवस्थापन सम्बन्धी सघन तालिम प्रदान गरियो।',
      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800'
    },
    {
      date: '२०८१ बैशाख ५',
      tag: 'अद्यावधिक',
      title: 'नयाँ मर्फिन वितरण निर्देशिका जारी',
      summary: 'ग्रामीण स्वास्थ्य चौकीहरूमा मर्फिनको सुरक्षित उपलब्धता र वितरण सुनिश्चित गर्न पाटन स्वास्थ्य विज्ञान प्रतिष्ठानले नयाँ निर्देशिका ल्याएको छ।',
      image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800'
    },
    {
      date: '२०८१ चैत २८',
      tag: 'सफलताको कथा',
      title: 'दुर्गम गाउँमा घरदैलो सेवाको प्रभाव',
      summary: 'ललितपुरको दक्षिणी भेगमा रहेका बिरामीहरूका लागि घरमै पुगेर प्रदान गरिएको उपशामक सेवाले बिरामीको जीवनस्तरमा सुधार ल्याएको छ।',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section className="section-spacing" style={{ backgroundColor: 'var(--slate-50)' }}>
      <div className="container">
        <div style={newsHeader}>
          <div>
            <div className="badge">समाचार र अपडेटहरू</div>
            <h2>Latest News & Updates</h2>
          </div>
          <button className="btn-enterprise btn-enterprise-outline">
            सबै समाचार हेर्नुहोस् <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid-3">
          {newsItems.map((item, i) => (
            <div key={i} className="card-premium" style={newsCard}>
              <div style={imageWrapper}>
                <img src={item.image} alt={item.title} style={newsImage} />
                <div style={tagBadge}>{item.tag}</div>
              </div>
              <div style={newsContent}>
                <div style={dateRow}>
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
                <h3 style={itemTitle}>{item.title}</h3>
                <p style={itemSummary}>{item.summary}</p>
                <div style={readMore}>
                  थप पढ्नुहोस् <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const newsHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  marginBottom: '64px'
};

const newsCard = {
  padding: 0,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column'
};

const imageWrapper = {
  position: 'relative',
  width: '100%',
  height: '240px',
  overflow: 'hidden'
};

const newsImage = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.5s ease'
};

const tagBadge = {
  position: 'absolute',
  top: '20px',
  left: '20px',
  backgroundColor: 'var(--primary)',
  color: 'white',
  padding: '6px 14px',
  borderRadius: '8px',
  fontSize: '0.7rem',
  fontWeight: '800',
  textTransform: 'uppercase'
};

const newsContent = {
  padding: '32px'
};

const dateRow = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: 'var(--slate-400)',
  fontSize: '0.85rem',
  marginBottom: '16px',
  fontWeight: '600'
};

const itemTitle = {
  fontSize: '1.4rem',
  marginBottom: '16px',
  lineHeight: 1.4,
  color: 'var(--slate-900)'
};

const itemSummary = {
  fontSize: '0.95rem',
  color: 'var(--slate-600)',
  lineHeight: 1.6,
  marginBottom: '24px'
};

const readMore = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: 'var(--primary)',
  fontSize: '0.9rem',
  fontWeight: '800',
  cursor: 'pointer'
};

const Home = () => {
  return (
    <div className="fade-up">
      <Hero />
      
      {/* Mission Section */}
      <section className="section-spacing" style={{ backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '80px' }}>
            <div style={storyContent}>
              <div className="badge">Our Mission</div>
              <h2 style={{ fontSize: '4.2rem', marginBottom: '32px' }}>Equity in <br />End-of-Life Care.</h2>
              <p style={missionSubtitle}>
                No person should die in pain because of where they live. PAHS is dedicated 
                to integrating palliative care into the existing primary health care 
                system, ensuring that every district health post is equipped with the 
                tools and knowledge to provide comfort.
              </p>
              <button className="btn-enterprise btn-enterprise-primary" style={{ marginTop: '32px' }}>
                Learn Our Strategy
              </button>
            </div>

            <div style={pillarCard}>
              <div style={cardHeader}>
                <h3 style={{ fontSize: '1.5rem' }}>The Public Health Imperative</h3>
                <div style={headerDivider}></div>
              </div>
              <p style={cardBodyText}>
                Nepal's geographic diversity requires a decentralized approach. By training 
                local leaders and utilizing the FCHV network, we bypass the barriers of 
                terrain to reach those most in need.
              </p>
              
              <div style={pillarList}>
                <PillarItem text="Task-shifting models" />
                <PillarItem text="Sustainable opioid supply chains" />
                <PillarItem text="Local community mobilization" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <NewsSection />

      <div className="container" style={{ padding: '80px 0' }}>
        <TrainingResources />
      </div>
    </div>
  );
};

const PillarItem = ({ text }) => (
  <div style={pillarItemStyle}>
    <div style={pillarDot}></div>
    <span style={{ fontSize: '0.95rem', fontWeight: '600' }}>{text}</span>
  </div>
);

const storyContent = { paddingRight: '40px' };
const missionSubtitle = { fontSize: '1.35rem', color: 'var(--slate-600)', lineHeight: 1.6, maxWidth: '600px' };

const pillarCard = {
  background: '#fcfcfc',
  padding: '64px',
  borderRadius: '32px',
  color: 'var(--slate-900)',
  boxShadow: 'var(--shadow-lg)',
  border: '1.5px solid var(--slate-100)',
  position: 'relative'
};

const cardHeader = { marginBottom: '32px' };
const headerDivider = { width: '40px', height: '6px', background: 'var(--primary)', marginTop: '12px', borderRadius: '3px' };
const cardBodyText = { fontSize: '1.1rem', lineHeight: 1.7, color: 'var(--slate-600)', marginBottom: '40px' };
const pillarList = { display: 'flex', flexDirection: 'column', gap: '16px' };
const pillarItemStyle = { display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 0', borderBottom: '1px solid var(--slate-100)' };
const pillarDot = { width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' };

export default Home;
