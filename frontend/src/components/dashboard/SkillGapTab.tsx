import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Code, Target, ChevronRight, CheckCircle2 } from 'lucide-react';

const SkillGapTab = ({ result }: { result: any }) => {
  const [completedSkills, setCompletedSkills] = useState<Record<string, boolean>>({});

  const toggleComplete = (skill: string) => {
    setCompletedSkills(prev => ({ ...prev, [skill]: !prev[skill] }));
  };

  const totalGaps = result.skillGapIntelligence.length;
  const closedGaps = Object.values(completedSkills).filter(Boolean).length;
  const reductionPercent = totalGaps > 0 ? Math.round((closedGaps / totalGaps) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>Skill Gap Intelligence</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Detailed breakdown of missing requirements and learning paths.</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', padding: '12px 24px', borderRadius: '8px', minWidth: '200px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <span>Gap Reduction Tracker</span>
            <span style={{ fontWeight: 600, color: '#fff' }}>{reductionPercent}%</span>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${reductionPercent}%` }}
              style={{ height: '100%', background: 'var(--success)' }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {result.skillGapIntelligence.map((gap: any, i: number) => {
          const isDone = completedSkills[gap.skill];
          
          return (
            <motion.div key={i} className="glass-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} 
              style={{ 
                padding: '16px 20px', 
                borderLeft: `3px solid ${gap.priority === 'Critical' ? 'var(--danger)' : gap.priority === 'High' ? 'var(--warning)' : 'var(--primary)'}`,
                opacity: isDone ? 0.6 : 1,
                transition: 'all 0.3s'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <button 
                    onClick={() => toggleComplete(gap.skill)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: isDone ? 'var(--success)' : 'var(--text-secondary)' }}
                  >
                    <CheckCircle2 size={20} />
                  </button>
                  <h3 style={{ fontSize: '1.1rem', margin: 0, color: isDone ? 'var(--text-secondary)' : '#fff', textDecoration: isDone ? 'line-through' : 'none' }}>{gap.skill}</h3>
                  <span style={{ 
                    background: gap.priority === 'Critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', 
                    color: gap.priority === 'Critical' ? 'var(--danger)' : 'var(--warning)', 
                    padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase' 
                  }}>
                    {gap.priority}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span><strong style={{ color: '#fff' }}>Gap:</strong> {gap.gap}</span>
                  <span><strong style={{ color: '#fff' }}>Time:</strong> {gap.estimatedTime}</span>
                </div>
              </div>

              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                <strong>Why needed:</strong> {gap.why}
              </div>

              {/* Compact Learning Path */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', marginBottom: '4px', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>
                    <BookOpen size={14} /> What to Study
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#ccc' }}>{gap.whatToLearn}</div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--secondary)', marginBottom: '4px', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>
                    <Code size={14} /> Practice
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#ccc' }}>{gap.practice}</div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)', marginBottom: '4px', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>
                    <Target size={14} /> Certification
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#ccc' }}>{gap.certification}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {gap.resources.map((res: any, j: number) => (
                  <a key={j} href={res.url} target="_blank" rel="noreferrer" style={{ 
                    display: 'flex', alignItems: 'center', gap: '6px', 
                    background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', 
                    padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', color: '#fff', textDecoration: 'none'
                  }}>
                    {res.name}
                    <span style={{ fontSize: '0.65rem', background: res.type === 'FREE' ? 'var(--success)' : 'rgba(255,255,255,0.2)', padding: '2px 4px', borderRadius: '2px' }}>{res.type}</span>
                    <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillGapTab;
