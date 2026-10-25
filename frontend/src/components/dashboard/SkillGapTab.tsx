import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Code, Target, CheckCircle2 } from 'lucide-react';
import SkillRadarChart from '../RadarChart';

const SkillGapTab = ({ result }: { result: any }) => {
  const [completedSkills, setCompletedSkills] = useState<Record<string, boolean>>({});

  const toggleComplete = (skill: string) => {
    setCompletedSkills(prev => ({ ...prev, [skill]: !prev[skill] }));
  };

  const gaps = result.skillGapIntelligence || [];
  const totalGaps = gaps.length;
  const closedGaps = Object.values(completedSkills).filter(Boolean).length;
  const reductionPercent = totalGaps > 0 ? Math.round((closedGaps / totalGaps) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
      
      {/* Top Header & Visual Radar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Interactive Diagnostics
          </span>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '4px 0 8px', letterSpacing: '-0.02em' }}>
            Skill Gap Intelligence
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
            Direct comparison between your resume qualifications and the job description requirements with curated learning paths.
          </p>

          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', padding: '16px 20px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Gap Reduction Tracker</span>
              <span style={{ fontWeight: 700, color: 'var(--success)' }}>{reductionPercent}% Completed</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'var(--ring-trail)', borderRadius: '9999px', overflow: 'hidden' }}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${reductionPercent}%` }}
                style={{ height: '100%', background: 'var(--success)', borderRadius: '9999px' }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>{closedGaps} of {totalGaps} skills completed</span>
              <span>Target: 100% ATS match</span>
            </div>
          </div>
        </div>

        {/* Skill Radar Chart */}
        <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
            Competency Radar
          </div>
          <SkillRadarChart matched={result.matchedSkills || []} missing={result.missingSkills || []} />
        </div>
      </div>

      {/* Gap Action Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {gaps.map((gap: any, i: number) => {
          const isDone = completedSkills[gap.skill];
          
          return (
            <motion.div
              key={i}
              className="glass-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }} 
              style={{ 
                padding: '20px 24px', 
                borderLeft: `4px solid ${gap.priority === 'Critical' ? 'var(--danger)' : gap.priority === 'High' ? 'var(--warning)' : 'var(--primary)'}`,
                opacity: isDone ? 0.65 : 1,
                transition: 'all 0.25s',
                backgroundColor: isDone ? 'var(--input-bg)' : 'var(--glass-bg)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button 
                    onClick={() => toggleComplete(gap.skill)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', color: isDone ? 'var(--success)' : 'var(--text-muted)' }}
                    title={isDone ? 'Mark as incomplete' : 'Mark as learned'}
                  >
                    <CheckCircle2 size={22} />
                  </button>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0, color: isDone ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: isDone ? 'line-through' : 'none' }}>
                    {gap.skill}
                  </h3>
                  <span style={{ 
                    background: gap.priority === 'Critical' ? 'var(--danger-subtle)' : 'var(--warning-subtle)', 
                    color: gap.priority === 'Critical' ? 'var(--danger)' : 'var(--warning)', 
                    border: `1px solid ${gap.priority === 'Critical' ? 'var(--danger-border)' : 'var(--warning-border)'}`,
                    padding: '3px 10px', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' 
                  }}>
                    {gap.priority}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <span><strong>Proficiency Gap:</strong> {gap.gap}</span>
                  <span><strong>Estimated Time:</strong> {gap.estimatedTime}</span>
                </div>
              </div>

              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Why needed: </strong>{gap.why}
              </div>

              {/* Learning Path Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                <div style={{ background: 'var(--input-bg)', padding: '14px', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', marginBottom: '6px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    <BookOpen size={14} /> What to Study
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{gap.whatToLearn}</div>
                </div>

                <div style={{ background: 'var(--input-bg)', padding: '14px', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--secondary)', marginBottom: '6px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    <Code size={14} /> Hands-On Practice
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{gap.practice}</div>
                </div>

                <div style={{ background: 'var(--input-bg)', padding: '14px', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)', marginBottom: '6px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    <Target size={14} /> Recommended Cert / Project
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{gap.certification || gap.project}</div>
                </div>
              </div>

              {/* Learning Resources */}
              {gap.resources && gap.resources.length > 0 && (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Resources:</span>
                  {gap.resources.map((res: any, j: number) => (
                    <a
                      key={j}
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{ 
                        display: 'inline-flex', alignItems: 'center', gap: '6px', 
                        background: 'var(--card-bg)', border: '1px solid var(--glass-border)', 
                        padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--text-primary)', textDecoration: 'none',
                        transition: 'all 0.2s'
                      }}
                    >
                      <span>{res.name}</span>
                      <span style={{ fontSize: '0.65rem', background: res.type === 'FREE' ? 'var(--success-subtle)' : 'var(--primary-subtle)', color: res.type === 'FREE' ? 'var(--success)' : 'var(--primary)', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>
                        {res.type}
                      </span>
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillGapTab;
