import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const ImprovementsTab = ({ result }: { result: any }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>✨ Fix My Resume</h2>
          <p style={{ color: 'var(--text-secondary)' }}>AI-generated suggestions for your weak bullet points.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {result.resumeImprovements.map((imp: any, i: number) => (
          <motion.div key={i} className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ flex: '1 1 300px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '16px', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--danger)', textTransform: 'uppercase', fontWeight: 'bold' }}>Current (Weak)</span>
                <p style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>"{imp.current}"</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <ArrowRight className="icon-secondary" />
              </div>

              <div style={{ flex: '1 1 300px', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '16px', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--success)', textTransform: 'uppercase', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}><Sparkles size={12} /> AI Suggestion</span>
                <p style={{ marginTop: '8px', color: '#fff' }}>"{imp.suggestion}"</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Why this works better:</span>
                <p style={{ marginTop: '4px' }}>{imp.why}</p>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Expected Impact:</span>
                <p style={{ marginTop: '4px', fontWeight: 'bold', color: imp.impact === 'Critical' ? 'var(--danger)' : 'var(--primary)' }}>{imp.impact}</p>
              </div>
              <button className="btn-secondary" style={{ height: 'fit-content', alignSelf: 'flex-end' }}>Copy Text</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ImprovementsTab;
