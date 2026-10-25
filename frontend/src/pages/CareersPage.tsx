import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, ChevronRight, Layers, Cpu, Database, Cloud, Lock, Palette, Server, Target } from 'lucide-react';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';

const ICON_MAP: Record<string, any> = {
  'full-stack': Layers,
  'ai-ml': Cpu,
  'data-analyst': Database,
  'cloud': Cloud,
  'cybersecurity': Lock,
  'ui-ux': Palette,
  'backend': Server,
  'frontend': Layers,
  'data-scientist': Target
};

const CareersPage = () => {
  const [careers, setCareers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCareers();
  }, []);

  const fetchCareers = async () => {
    try {
      const res = await apiClient.get('/careers');
      setCareers(res.data);
    } catch {
      // Fallback
      setCareers([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1, padding: '40px 5% 60px', maxWidth: '1360px', margin: '0 auto', width: '100%' }}>
        <div style={{ marginBottom: '36px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--violet)', fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            <Compass size={14} /> DISHĀ (दिशा) • CAREER EXPLORER
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px', letterSpacing: '-0.02em' }}>
            Nine Guided <span className="gradient-text">Engineering Pathways</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '640px', marginTop: '6px' }}>
            Explore verified prerequisite chains, interactive competency graphs, and project milestones tailored to real hiring bars.
          </p>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading career pathways...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
            {careers.map((career) => {
              const IconComponent = ICON_MAP[career.id] || Compass;

              return (
                <div
                  key={career.id}
                  className="glass-panel"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, border-color 0.2s'
                  }}
                  onClick={() => navigate(`/careers/${career.id}`)}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                      <div
                        style={{
                          width: '46px',
                          height: '46px',
                          borderRadius: '12px',
                          background: 'var(--primary-subtle)',
                          color: 'var(--primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <IconComponent size={24} />
                      </div>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: '6px',
                          background: 'var(--input-bg)',
                          border: '1px solid var(--glass-border)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {career.level}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '2px' }}>
                      {career.title}
                    </h3>
                    <div className="devanagari" style={{ fontSize: '0.78rem', color: 'var(--violet)', fontWeight: 600, marginBottom: '10px' }}>
                      {career.devanagari}
                    </div>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '18px' }}>
                      {career.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                      {(career.core_skills || []).map((skill: string) => (
                        <span
                          key={skill}
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            background: 'var(--input-bg)',
                            border: '1px solid var(--glass-border)',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="btn-secondary" style={{ width: '100%', fontSize: '0.88rem' }}>
                    View Path &amp; Skill Graph <ChevronRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default CareersPage;
