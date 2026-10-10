import React from 'react';
import { motion } from 'framer-motion';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { Target, CheckCircle, AlertTriangle, TrendingUp, BookOpen } from 'lucide-react';
import SkillChart from '../SkillChart';

const ScoreRing = ({ value, label, color }: { value: number, label: string, color: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
    <div style={{ width: 100, height: 100 }}>
      <CircularProgressbar 
        value={value} 
        text={`${value}%`}
        styles={buildStyles({
          pathColor: color,
          textColor: '#fff',
          trailColor: 'rgba(255,255,255,0.1)',
          pathTransitionDuration: 1.5,
        })}
      />
    </div>
    <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{label}</span>
  </div>
);

const OverviewTab = ({ result, setActiveTab }: { result: any, setActiveTab: (t: string) => void }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Top Main Score */}
      <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <div style={{ width: 150, height: 150 }}>
          <CircularProgressbar 
            value={result.careerReadiness} 
            text={`${result.careerReadiness}`}
            styles={buildStyles({
              pathColor: 'var(--primary)',
              textColor: '#fff',
              trailColor: 'rgba(255,255,255,0.1)',
            })}
          />
        </div>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Overall Career Readiness</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Based on your ATS Match, Resume Health, and Interview Predictability.</p>
        </div>
      </motion.div>

      {/* Mini Scores */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ display: 'flex', justifyContent: 'center' }}>
          <ScoreRing value={result.atsScore} label="ATS Score" color="var(--success)" />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ display: 'flex', justifyContent: 'center' }}>
          <ScoreRing value={result.matchPercentage} label="Job Match" color="var(--warning)" />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ display: 'flex', justifyContent: 'center' }}>
          <ScoreRing value={result.healthScore} label="Resume Health" color="var(--primary)" />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ display: 'flex', justifyContent: 'center' }}>
          <ScoreRing value={result.interviewReadiness} label="Interview Readiness" color="var(--secondary)" />
        </motion.div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--success)' }}><CheckCircle size={20} /> Your Strengths</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {result.matchedSkills.slice(0, 5).map((skill: string, i: number) => (
              <span key={i} style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '6px 12px', borderRadius: '999px', fontSize: '0.875rem' }}>{skill}</span>
            ))}
          </div>
        </motion.div>

        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--danger)' }}><AlertTriangle size={20} /> Critical Gaps</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            {result.missingSkills.slice(0, 5).map((skill: string, i: number) => (
              <span key={i} style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '6px 12px', borderRadius: '999px', fontSize: '0.875rem' }}>{skill}</span>
            ))}
          </div>
          <button className="btn-secondary" style={{ width: '100%' }} onClick={() => setActiveTab('Skill Gap')}>Fix Gaps Now →</button>
        </motion.div>
      </div>
      
    </div>
  );
};

export default OverviewTab;
