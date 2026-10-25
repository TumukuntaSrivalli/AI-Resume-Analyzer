import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle, AlertTriangle, Scan } from 'lucide-react';

const ResumeXRayTab = ({ result }: { result: any }) => {
  const xray = result.resumeXRay || {};
  const sections = [
    { name: 'Summary', data: xray.summary || { status: 'Good', strengths: [], problems: [], suggestions: [] } },
    { name: 'Experience', data: xray.experience || { status: 'Strong', strengths: [], problems: [], suggestions: [] } },
    { name: 'Skills', data: xray.skills || { status: 'Moderate', strengths: [], problems: [], suggestions: [] } },
    { name: 'Education', data: xray.education || { status: 'Strong', strengths: [], problems: [], suggestions: [] } },
    { name: 'Projects', data: xray.projects || { status: 'Moderate', strengths: [], problems: [], suggestions: [] } }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', background: 'var(--primary-subtle)', padding: '4px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
          <Scan size={12} /> DEEP STRUCTURAL AUDIT
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '2px 0 8px', letterSpacing: '-0.02em' }}>
          Resume X-Ray Inspection
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          AI section-by-section breakdown identifying structural strengths, hidden pitfalls, and high-impact revisions.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '18px' }}>
        {sections.map((sec: any, i: number) => {
          const isStrong = sec.data.status === 'Strong';
          const isWeak = sec.data.status === 'Weak';

          return (
            <motion.div 
              key={i} 
              className="glass-panel" 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: i * 0.05 }}
              style={{
                borderLeft: `4px solid ${isStrong ? 'var(--success)' : isWeak ? 'var(--danger)' : 'var(--warning)'}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '8px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {sec.name} Section
                </h3>
                <span style={{ 
                  background: isStrong ? 'var(--success-subtle)' : isWeak ? 'var(--danger-subtle)' : 'var(--warning-subtle)',
                  color: isStrong ? 'var(--success)' : isWeak ? 'var(--danger)' : 'var(--warning)',
                  border: `1px solid ${isStrong ? 'var(--success-border)' : isWeak ? 'var(--danger-border)' : 'var(--warning-border)'}`,
                  padding: '4px 12px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase'
                }}>
                  {sec.data.status} Rating
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                <div style={{ background: 'var(--input-bg)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success)', marginBottom: '10px', fontSize: '0.9rem', fontWeight: 700 }}>
                    <CheckCircle size={16} /> Strengths
                  </h4>
                  <ul style={{ paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {sec.data.strengths.map((item: string, j: number) => <li key={j}>{item}</li>)}
                    {sec.data.strengths.length === 0 && <li style={{ color: 'var(--text-muted)' }}>None detected</li>}
                  </ul>
                </div>

                <div style={{ background: 'var(--input-bg)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger)', marginBottom: '10px', fontSize: '0.9rem', fontWeight: 700 }}>
                    <AlertTriangle size={16} /> Problems / Risks
                  </h4>
                  <ul style={{ paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {sec.data.problems.map((item: string, j: number) => <li key={j}>{item}</li>)}
                    {sec.data.problems.length === 0 && <li style={{ color: 'var(--text-muted)' }}>None detected</li>}
                  </ul>
                </div>

                <div style={{ background: 'var(--input-bg)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '10px', fontSize: '0.9rem', fontWeight: 700 }}>
                    <ShieldAlert size={16} /> AI Suggestions
                  </h4>
                  <ul style={{ paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {sec.data.suggestions.map((item: string, j: number) => <li key={j}>{item}</li>)}
                    {sec.data.suggestions.length === 0 && <li style={{ color: 'var(--text-muted)' }}>Looking good!</li>}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ResumeXRayTab;
