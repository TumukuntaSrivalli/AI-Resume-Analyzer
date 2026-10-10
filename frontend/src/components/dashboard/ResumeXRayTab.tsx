import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';

const ResumeXRayTab = ({ result }: { result: any }) => {
  const sections = [
    { name: 'Summary', data: result.resumeXRay.summary },
    { name: 'Experience', data: result.resumeXRay.experience },
    { name: 'Skills', data: result.resumeXRay.skills },
    { name: 'Education', data: result.resumeXRay.education },
    { name: 'Projects', data: result.resumeXRay.projects }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Resume X-Ray</h2>
        <p style={{ color: 'var(--text-secondary)' }}>How the AI intelligence system interprets your resume sections.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        {sections.map((sec: any, i: number) => (
          <motion.div key={i} className="glass-panel" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.25rem' }}>{sec.name} Section</h3>
              <span style={{ 
                background: sec.data.status === 'Strong' ? 'rgba(16, 185, 129, 0.1)' : sec.data.status === 'Weak' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                color: sec.data.status === 'Strong' ? 'var(--success)' : sec.data.status === 'Weak' ? 'var(--danger)' : 'var(--warning)',
                padding: '4px 12px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600
              }}>
                {sec.data.status}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success)', marginBottom: '8px' }}><CheckCircle size={16} /> Strengths</h4>
                <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {sec.data.strengths.map((item: string, j: number) => <li key={j}>{item}</li>)}
                  {sec.data.strengths.length === 0 && <li>None detected</li>}
                </ul>
              </div>
              <div>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger)', marginBottom: '8px' }}><AlertTriangle size={16} /> Problems</h4>
                <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {sec.data.problems.map((item: string, j: number) => <li key={j}>{item}</li>)}
                  {sec.data.problems.length === 0 && <li>None detected</li>}
                </ul>
              </div>
              <div>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '8px' }}><ShieldAlert size={16} /> Suggestions</h4>
                <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {sec.data.suggestions.map((item: string, j: number) => <li key={j}>{item}</li>)}
                  {sec.data.suggestions.length === 0 && <li>Looking good!</li>}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ResumeXRayTab;
