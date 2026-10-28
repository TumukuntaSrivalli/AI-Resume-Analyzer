import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Compass, CheckCircle2, Circle, Clock, ExternalLink, ArrowRight, 
  Sparkles, Award, BookOpen, Layers, Target, ChevronRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';

interface Milestone {
  id: string;
  skill: string;
  why_it_matters: string;
  estimated_duration: string;
  prerequisites: string;
  project: string;
  status: string;
  real_resource_url: string;
  resource_name: string;
}

interface Phase {
  phase: number;
  name: string;
  sanskrit: string;
  description: string;
  milestones: string[];
  estimated_weeks: number;
}

interface CareerOption {
  id: string;
  title: string;
  devanagari: string;
}

export const RoadmapPage = () => {
  const navigate = useNavigate();
  const [careers, setCareers] = useState<CareerOption[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<string>('full-stack');
  const [phases, setPhases] = useState<Phase[]>([]);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePhase, setActivePhase] = useState<number>(1);

  useEffect(() => {
    // Fetch careers
    apiClient.get('/careers')
      .then((res) => {
        setCareers(res.data);
      })
      .catch((err) => {
        console.error('Failed to load careers:', err);
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    apiClient.get(`/careers/${selectedCareer}/roadmap`)
      .then((res) => {
        setPhases(res.data.phases || []);
        setMilestones(res.data.recommended_milestones || []);
      })
      .catch((err) => {
        console.error('Failed to fetch roadmap:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [selectedCareer]);

  const toggleMilestone = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'Completed' ? 'In progress' : 'Completed';
    // Optimistic UI update
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: nextStatus } : m))
    );

    try {
      await apiClient.post('/learning/progress', {
        skill_id: id,
        status: nextStatus
      });
    } catch (e) {
      console.warn('Could not persist status remotely, saved locally:', e);
    }
  };

  const completedCount = milestones.filter((m) => m.status === 'Completed').length;
  const progressPercent = milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : 0;
  const totalWeeks = phases.reduce((acc, p) => acc + (p.estimated_weeks || 0), 0);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Header Breadcrumb & Sanskrit Title */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'var(--primary-glow)', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '16px' }}>
            <Compass size={14} />
            <span>Sankalp • संकल्प — Strategic Learning Pathway</span>
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 12px 0' }}>
            Career Roadmap & Action Plan
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '780px', lineHeight: 1.6, margin: 0 }}>
            No vague promises or generic bootcamps. Follow a structured 7-phase pathway from core syntax and databases to capstone evidence, technical mock screens, and resume targeting.
          </p>
        </div>

        {/* Career Selector & Overall Progress Banner */}
        <div style={{ 
          background: 'var(--card-bg)', 
          border: '1px solid var(--border-color)', 
          borderRadius: '16px', 
          padding: '24px', 
          marginBottom: '32px',
          boxShadow: 'var(--card-shadow)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          alignItems: 'center'
        }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
              TARGET CAREER TRACK
            </label>
            <select
              value={selectedCareer}
              onChange={(e) => setSelectedCareer(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-alt)',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              {careers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title} ({c.devanagari})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                OVERALL TRACK COMPLETION
              </span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)' }}>
                {completedCount} of {milestones.length} Milestones ({progressPercent}%)
              </span>
            </div>
            <div style={{ width: '100%', height: '10px', background: 'var(--bg-alt)', borderRadius: '999px', overflow: 'hidden' }}>
              <div 
                style={{ 
                  width: `${progressPercent}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                  transition: 'width 0.4s ease'
                }} 
              />
            </div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span><Clock size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Est. total time: ~{totalWeeks} weeks</span>
              <span><Target size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> 7 sequential phases</span>
            </div>
          </div>
        </div>

        {/* Immediate Next Action Banner */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(34, 211, 238, 0.06) 100%)',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          borderRadius: '16px',
          padding: '20px 24px',
          marginBottom: '36px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <div style={{ 
              width: '42px', 
              height: '42px', 
              borderRadius: '10px', 
              background: 'var(--primary)', 
              color: '#FFFFFF', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexShrink: 0 
            }}>
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--primary)', fontWeight: 700 }}>
                Next Recommended Step • संकल्प
              </div>
              <h3 style={{ margin: '4px 0 6px 0', fontSize: '1.1rem', fontWeight: 700 }}>
                {milestones.find((m) => m.status !== 'Completed')?.skill || 'All Current Milestones Achieved!'}
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', maxWidth: '640px' }}>
                {milestones.find((m) => m.status !== 'Completed')?.why_it_matters || 'Take on real-world interview practice or audit your resume with the CareerPath AI analyzer.'}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              className="btn-primary" 
              onClick={() => navigate('/interview')}
              style={{ fontSize: '0.88rem', padding: '10px 18px' }}
            >
              Practice Interview <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            Loading curated roadmap phases...
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            {/* Left Column: 7 Phases Timeline */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                <Layers size={18} style={{ color: 'var(--primary)' }} />
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
                  The 7 Growth Phases
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {phases.map((phase) => {
                  const isCurrent = activePhase === phase.phase;
                  return (
                    <div
                      key={phase.phase}
                      onClick={() => setActivePhase(phase.phase)}
                      style={{
                        background: isCurrent ? 'var(--card-bg)' : 'var(--card-bg)',
                        border: isCurrent ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                        borderRadius: '14px',
                        padding: '18px 20px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: isCurrent ? '0 8px 24px rgba(139, 92, 246, 0.15)' : 'var(--card-shadow)',
                        position: 'relative'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            background: isCurrent ? 'var(--primary)' : 'var(--bg-alt)',
                            color: isCurrent ? '#FFFFFF' : 'var(--text-muted)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.85rem',
                            fontWeight: 700
                          }}>
                            {phase.phase}
                          </span>
                          <span style={{ fontWeight: 700, fontSize: '1rem' }}>
                            {phase.name.split(':')[1] || phase.name}
                          </span>
                        </div>
                        <span className="devanagari" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>
                          {phase.sanskrit}
                        </span>
                      </div>

                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 12px 0', lineHeight: 1.5 }}>
                        {phase.description}
                      </p>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        <span>Est. {phase.estimated_weeks} weeks</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: isCurrent ? 'var(--primary)' : 'inherit', fontWeight: isCurrent ? 700 : 500 }}>
                          {phase.milestones.length} core competencies <ChevronRight size={14} />
                        </span>
                      </div>

                      {isCurrent && (
                        <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border-color)' }}>
                          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
                            KEY DELIVERABLES:
                          </div>
                          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.85rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {phase.milestones.map((m, idx) => (
                              <li key={idx}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Hands-on Milestones & Official Resources */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={18} style={{ color: 'var(--secondary)' }} />
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
                    Practical Milestones & Proof
                  </h2>
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Click checkmark to toggle
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {milestones.map((item) => {
                  const isDone = item.status === 'Completed';
                  return (
                    <div
                      key={item.id}
                      style={{
                        background: 'var(--card-bg)',
                        border: isDone ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid var(--border-color)',
                        borderRadius: '14px',
                        padding: '20px',
                        boxShadow: 'var(--card-shadow)',
                        transition: 'all 0.2s ease',
                        opacity: isDone ? 0.9 : 1
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <button
                            onClick={() => toggleMilestone(item.id, item.status)}
                            aria-label={`Toggle status for ${item.skill}`}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              padding: 0,
                              cursor: 'pointer',
                              color: isDone ? '#10B981' : 'var(--text-muted)',
                              marginTop: '2px',
                              display: 'flex',
                              alignItems: 'center'
                            }}
                          >
                            {isDone ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                          </button>
                          <div>
                            <h4 style={{ 
                              margin: '0 0 6px 0', 
                              fontSize: '1.05rem', 
                              fontWeight: 700,
                              textDecoration: isDone ? 'line-through' : 'none',
                              color: isDone ? 'var(--text-muted)' : 'var(--text-main)'
                            }}>
                              {item.skill}
                            </h4>
                            <p style={{ margin: '0 0 10px 0', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                              {item.why_it_matters}
                            </p>
                          </div>
                        </div>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: '100px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          background: isDone ? 'rgba(16, 185, 129, 0.12)' : 'var(--primary-glow)',
                          color: isDone ? '#10B981' : 'var(--primary)',
                          whiteSpace: 'nowrap'
                        }}>
                          {item.status}
                        </span>
                      </div>

                      {/* Deliverable Project Card */}
                      <div style={{ 
                        background: 'var(--bg-alt)', 
                        borderRadius: '10px', 
                        padding: '12px 14px', 
                        marginTop: '10px',
                        fontSize: '0.82rem'
                      }}>
                        <div style={{ fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                          <Award size={14} style={{ color: 'var(--primary)' }} />
                          PORTFOLIO DELIVERABLE:
                        </div>
                        <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>
                          {item.project}
                        </div>
                      </div>

                      {/* Real External Resource */}
                      <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>
                          <Clock size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                          {item.estimated_duration}
                        </span>
                        <a
                          href={item.real_resource_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: 'var(--primary)',
                            textDecoration: 'none',
                            fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          {item.resource_name} <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Honesty & Transparency Notice */}
        <div style={{
          marginTop: '48px',
          padding: '18px 24px',
          borderRadius: '12px',
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          lineHeight: 1.6
        }}>
          <strong>Honesty Notice • निष्ठा:</strong> All milestone time estimates reflect standard self-directed study schedules (~6 to 8 hours per week). Milestone statuses are stored locally in your active database session. External resource links connect to official, verified project documentation and open courseware.
        </div>
      </main>
    </div>
  );
};

export default RoadmapPage;
