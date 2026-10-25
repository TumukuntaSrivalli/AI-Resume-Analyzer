import { motion } from 'framer-motion';
import { Scan, Eye, CheckCircle, AlertCircle, Briefcase } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { useTheme } from '../../context/ThemeContext';

const InsightsTab = ({ result }: { result: any }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ats = result.atsSimulation || { parsingConfidence: 85, formattingIssues: [] };
  const recruiter = result.recruiterView || { targetRole: 'Software Engineer', experience: '3+ Years', majorStrength: 'Strong technical background', majorConcern: 'Could include more quantified impact' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', background: 'var(--primary-subtle)', padding: '4px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
          <Briefcase size={12} /> DUAL PERSPECTIVE AUDIT
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '2px 0 8px', letterSpacing: '-0.02em' }}>
          ATS &amp; Recruiter Perception
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Evaluates how your resume fares against machine parsers (ATS) and human recruiters in a high-speed 6-second scan.
        </p>
      </div>

      {/* ATS Parsing Simulation */}
      <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Scan style={{ color: 'var(--primary)' }} size={22} /> ATS Parsing Simulation
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.9rem' }}>
          How automated Applicant Tracking Systems read and tokenize your resume format.
        </p>
        
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ width: 130, height: 130, flexShrink: 0 }}>
            <CircularProgressbar 
              value={ats.parsingConfidence} 
              text={`${ats.parsingConfidence}%`}
              styles={buildStyles({ 
                pathColor: 'var(--success)', 
                textColor: isDark ? '#f8fafc' : '#0f172a',
                trailColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(203, 213, 225, 0.5)',
                textSize: '22px'
              })}
            />
          </div>
          <div style={{ flex: 1, minWidth: '260px' }}>
            <h4 style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>Parsing Confidence Index</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '14px', lineHeight: 1.5 }}>
              A high score indicates clear typography, standard heading hierarchy, and zero unparsable columns or nested graphics.
            </p>
            
            <div style={{ background: 'var(--input-bg)', padding: '14px 18px', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--warning)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '8px' }}>
                <AlertCircle size={16} /> Formatting Observations:
              </div>
              <ul style={{ paddingLeft: '18px', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {ats.formattingIssues.map((item: string, i: number) => <li key={i}>{item}</li>)}
                {ats.formattingIssues.length === 0 && <li style={{ color: 'var(--success)' }}>✓ No severe ATS formatting issues detected!</li>}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recruiter 6-Second View */}
      <motion.div className="glass-panel" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Eye style={{ color: 'var(--secondary)' }} size={22} /> Recruiter 6-Second Impression
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem' }}>
          What a senior talent recruiter extracts during their initial screening glance.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          <div style={{ background: 'var(--input-bg)', padding: '18px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
              Target Role Recognized
            </span>
            <p style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: '6px', color: 'var(--text-primary)' }}>{recruiter.targetRole}</p>
          </div>

          <div style={{ background: 'var(--input-bg)', padding: '18px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em' }}>
              Perceived Experience Level
            </span>
            <p style={{ fontSize: '1.15rem', fontWeight: 800, marginTop: '6px', color: 'var(--text-primary)' }}>{recruiter.experience}</p>
          </div>

          <div style={{ background: 'var(--input-bg)', padding: '18px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--success)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <CheckCircle size={12} /> Standout Strength
            </span>
            <p style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '6px', color: 'var(--text-primary)', lineHeight: 1.4 }}>{recruiter.majorStrength}</p>
          </div>

          <div style={{ background: 'var(--input-bg)', padding: '18px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--danger)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <AlertCircle size={12} /> Primary Hesitation
            </span>
            <p style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '6px', color: 'var(--text-primary)', lineHeight: 1.4 }}>{recruiter.majorConcern}</p>
          </div>
        </div>
      </motion.div>

    </div>
  );
};

export default InsightsTab;
