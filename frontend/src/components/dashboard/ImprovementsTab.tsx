import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Check, FileCheck } from 'lucide-react';

const ImprovementsTab = ({ result }: { result: any }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const improvements = result.resumeImprovements || [];

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', background: 'var(--primary-subtle)', padding: '4px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
          <Sparkles size={12} /> BULLET POINT RE-ENGINEERING
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '2px 0 8px', letterSpacing: '-0.02em' }}>
          Fix My Resume
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          AI-rephrased bullet points that transform passive, vague duties into high-impact, quantifiable achievements.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        {improvements.map((imp: any, i: number) => (
          <motion.div
            key={i}
            className="glass-panel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{ padding: '24px' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
              
              {/* Current (Weak) */}
              <div style={{ 
                background: 'var(--danger-subtle)', 
                border: '1px solid var(--danger-border)', 
                padding: '18px', 
                borderRadius: '12px' 
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--danger)', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.04em' }}>
                  Current (Weak / Passive)
                </span>
                <p style={{ marginTop: '8px', color: 'var(--text-secondary)', fontSize: '0.95rem', fontStyle: 'italic', lineHeight: 1.5 }}>
                  "{imp.current}"
                </p>
              </div>

              {/* AI Improved */}
              <div style={{ 
                background: 'var(--success-subtle)', 
                border: '1px solid var(--success-border)', 
                padding: '18px', 
                borderRadius: '12px',
                position: 'relative'
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--success)', textTransform: 'uppercase', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px', letterSpacing: '0.04em' }}>
                  <Sparkles size={14} /> AI Optimized Achievement
                </span>
                <p style={{ marginTop: '8px', color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.95rem', lineHeight: 1.5 }}>
                  "{imp.suggestion}"
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--glass-border)' }}>
              <div style={{ flex: '1 1 300px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Why this scores higher:
                </span>
                <p style={{ marginTop: '4px', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {imp.why}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                    Expected Impact:
                  </span>
                  <p style={{ 
                    marginTop: '2px', 
                    fontWeight: 800, 
                    fontSize: '0.9rem',
                    color: imp.impact === 'Critical' ? 'var(--danger)' : 'var(--primary)' 
                  }}>
                    {imp.impact || 'High'} Impact
                  </p>
                </div>

                <button
                  className="btn-secondary"
                  onClick={() => handleCopy(imp.suggestion, i)}
                  style={{ fontSize: '0.85rem', padding: '8px 16px' }}
                >
                  {copiedIndex === i ? (
                    <>
                      <Check size={16} style={{ color: 'var(--success)' }} /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={16} /> Copy Bullet
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {improvements.length === 0 && (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '40px' }}>
            <FileCheck size={40} style={{ color: 'var(--success)', marginBottom: '12px' }} />
            <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Your resume bullet points already demonstrate strong metrics!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImprovementsTab;
