import { motion } from 'framer-motion';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { CheckCircle, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import 'react-circular-progressbar/dist/styles.css';

interface ScoreRingProps {
  value: number;
  label: string;
  color: string;
  isDark: boolean;
}

const ScoreRing = ({ value, label, color, isDark }: ScoreRingProps) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
    <div style={{ width: 100, height: 100 }}>
      <CircularProgressbar 
        value={value} 
        text={`${value}%`}
        styles={buildStyles({
          pathColor: color,
          textColor: isDark ? '#E7EEE8' : '#1D2824',
          trailColor: isDark ? 'rgba(215, 250, 117, 0.08)' : '#E8ECE7',
          textSize: '22px',
          pathTransitionDuration: 1.2,
        })}
      />
    </div>
    <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{label}</span>
  </div>
);

const OverviewTab = ({ result, setActiveTab }: { result: any, setActiveTab: (t: string) => void }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const compositeScore = result.explainable_match_estimate || result.careerReadiness || 78;
  const rb = result.rubric_breakdown || {};
  const skillCoveragePct = rb.skill_coverage !== undefined ? Math.round((rb.skill_coverage / 30) * 100) : (result.atsScore || 80);
  const experiencePct = rb.experience !== undefined ? Math.round((rb.experience / 20) * 100) : (result.matchPercentage || 75);
  const projectsPct = rb.projects !== undefined ? Math.round((rb.projects / 15) * 100) : (result.healthScore || 85);
  const readabilityPct = rb.readability !== undefined ? Math.round((rb.readability / 10) * 100) : (result.interviewReadiness || 70);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      
      {/* Top Main Score Card */}
      <motion.div
        className="glass-panel"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '36px',
          flexWrap: 'wrap',
          background: isDark ? '#202B24' : '#EAF0E6',
          borderColor: isDark ? '#2B3830' : '#E8ECE7',
          padding: '28px 32px'
        }}
      >
        <div style={{ width: 130, height: 130, flexShrink: 0 }}>
          <CircularProgressbar 
            value={compositeScore} 
            text={`${compositeScore}%`}
            styles={buildStyles({
              pathColor: 'var(--primary)',
              textColor: isDark ? '#E7EEE8' : '#1D2824',
              trailColor: isDark ? 'rgba(215, 250, 117, 0.08)' : '#E8ECE7',
              textSize: '24px',
              pathTransitionDuration: 1.5,
            })}
          />
        </div>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', background: 'var(--primary-subtle)', padding: '4px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
            <Sparkles size={12} /> EXPLAINABLE RUBRIC SCORE
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '6px', letterSpacing: '-0.02em' }}>
            Overall Career Readiness
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', lineHeight: 1.6 }}>
            Calculated across public 6-criteria rubric: Skill Coverage (30 pts), Experience (20 pts), Projects (15 pts), Requirement Coverage (15 pts), Metrics Specificity (10 pts), and Readability (10 pts).
          </p>
        </div>
      </motion.div>

      {/* Mini Score Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} style={{ display: 'flex', justifyContent: 'center', padding: '22px' }}>
          <ScoreRing value={skillCoveragePct} label="Skill Coverage" color="var(--success)" isDark={isDark} />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ display: 'flex', justifyContent: 'center', padding: '22px' }}>
          <ScoreRing value={experiencePct} label="Experience Signals" color="var(--warning)" isDark={isDark} />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} style={{ display: 'flex', justifyContent: 'center', padding: '22px' }}>
          <ScoreRing value={projectsPct} label="Project Depth" color="var(--primary)" isDark={isDark} />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ display: 'flex', justifyContent: 'center', padding: '22px' }}>
          <ScoreRing value={readabilityPct} label="Document Clarity" color="var(--secondary)" isDark={isDark} />
        </motion.div>
      </div>

      {/* Strengths & Critical Gaps Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--success)', fontSize: '1.1rem', fontWeight: 700 }}>
            <CheckCircle size={20} /> Verified Strengths
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '14px' }}>
            Skills and qualifications that match the job description accurately:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(result.matchedSkills || []).slice(0, 8).map((skill: string, i: number) => (
              <span
                key={i}
                style={{
                  background: 'var(--success-subtle)',
                  color: 'var(--success)',
                  border: '1px solid var(--success-border)',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--danger)', fontSize: '1.1rem', fontWeight: 700 }}>
            <AlertTriangle size={20} /> Critical Skill Gaps
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '14px' }}>
            Required or highly preferred skills missing from your current resume:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
            {(result.missingSkills || []).slice(0, 8).map((skill: string, i: number) => (
              <span
                key={i}
                style={{
                  background: 'var(--danger-subtle)',
                  color: 'var(--danger)',
                  border: '1px solid var(--danger-border)',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}
              >
                {skill}
              </span>
            ))}
          </div>
          <button className="btn-primary" style={{ width: '100%', fontSize: '0.9rem' }} onClick={() => setActiveTab('Skill Gap')}>
            View Learning Roadmap &amp; Fix Gaps <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
      
    </div>
  );
};

export default OverviewTab;
