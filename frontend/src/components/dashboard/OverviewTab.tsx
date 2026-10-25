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
          textColor: isDark ? '#f8fafc' : '#0f172a',
          trailColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(203, 213, 225, 0.6)',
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
          background: isDark
            ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(18, 22, 36, 0.7) 100%)'
            : 'linear-gradient(135deg, rgba(79, 70, 229, 0.06) 0%, rgba(255, 255, 255, 0.9) 100%)',
          borderColor: isDark ? 'rgba(99, 102, 241, 0.25)' : 'rgba(79, 70, 229, 0.2)',
          padding: '28px 32px'
        }}
      >
        <div style={{ width: 130, height: 130, flexShrink: 0 }}>
          <CircularProgressbar 
            value={result.careerReadiness || 78} 
            text={`${result.careerReadiness || 78}`}
            styles={buildStyles({
              pathColor: 'var(--primary)',
              textColor: isDark ? '#f8fafc' : '#0f172a',
              trailColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(203, 213, 225, 0.6)',
              textSize: '24px',
              pathTransitionDuration: 1.5,
            })}
          />
        </div>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', background: 'var(--primary-subtle)', padding: '4px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
            <Sparkles size={12} /> COMPOSITE READINESS
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '6px', letterSpacing: '-0.02em' }}>
            Overall Career Readiness
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', lineHeight: 1.6 }}>
            Calculated across Applicant Tracking System (ATS) parsability, keyword alignment with target JD, and interview predictability score.
          </p>
        </div>
      </motion.div>

      {/* Mini Score Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} style={{ display: 'flex', justifyContent: 'center', padding: '22px' }}>
          <ScoreRing value={result.atsScore || 80} label="ATS Compatibility" color="var(--success)" isDark={isDark} />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ display: 'flex', justifyContent: 'center', padding: '22px' }}>
          <ScoreRing value={result.matchPercentage || 75} label="Job Match Score" color="var(--warning)" isDark={isDark} />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} style={{ display: 'flex', justifyContent: 'center', padding: '22px' }}>
          <ScoreRing value={result.healthScore || 85} label="Resume Health" color="var(--primary)" isDark={isDark} />
        </motion.div>
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ display: 'flex', justifyContent: 'center', padding: '22px' }}>
          <ScoreRing value={result.interviewReadiness || 70} label="Interview Readiness" color="var(--secondary)" isDark={isDark} />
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
