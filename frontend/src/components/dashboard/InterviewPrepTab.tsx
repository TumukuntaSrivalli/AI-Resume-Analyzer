import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareText, Terminal, Users, Sparkles, HelpCircle } from 'lucide-react';

const InterviewPrepTab = ({ result }: { result: any }) => {
  const [activeCategory, setActiveCategory] = useState<'technical' | 'behavioral' | 'hr'>('technical');

  const questions = (result.interviewQuestions && result.interviewQuestions[activeCategory]) || [];
  const starHint = (result.interviewQuestions && result.interviewQuestions.starHints) || 'Structure response with Situation, Task, Action, and Measurable Result.';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', background: 'var(--primary-subtle)', padding: '4px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
          <MessageSquareText size={12} /> INTERVIEW READINESS PREDICTOR
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '2px 0 8px', letterSpacing: '-0.02em' }}>
          Predictive Interview Preparation
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          AI-generated technical, situational behavioral, and HR questions predicted specifically from your resume gaps and the job description.
        </p>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <button
          className={activeCategory === 'technical' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setActiveCategory('technical')}
          style={{ fontSize: '0.9rem' }}
        >
          <Terminal size={17} /> Technical Depth
        </button>
        <button
          className={activeCategory === 'behavioral' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setActiveCategory('behavioral')}
          style={{ fontSize: '0.9rem' }}
        >
          <MessageSquareText size={17} /> Behavioral (STAR Method)
        </button>
        <button
          className={activeCategory === 'hr' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setActiveCategory('hr')}
          style={{ fontSize: '0.9rem' }}
        >
          <Users size={17} /> Cultural &amp; Leadership Fit
        </button>
      </div>

      {/* Question Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {questions.map((q: string, i: number) => (
          <motion.div
            key={i}
            className="glass-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '14px' }}>
              <span style={{ 
                background: 'var(--primary-subtle)', 
                color: 'var(--primary)', 
                fontWeight: 800, 
                fontSize: '0.85rem',
                padding: '4px 10px', 
                borderRadius: '8px',
                border: '1px solid var(--primary-border)',
                flexShrink: 0
              }}>
                Q{i + 1}
              </span>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.4, color: 'var(--text-primary)' }}>
                {q}
              </h3>
            </div>
            
            <div style={{ 
              background: 'var(--input-bg)', 
              padding: '16px 20px', 
              borderLeft: '3px solid var(--secondary)', 
              borderRadius: '0 10px 10px 0',
              border: '1px solid var(--glass-border)',
              borderLeftColor: 'var(--secondary)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--secondary)', marginBottom: '6px', fontWeight: 700, letterSpacing: '0.04em' }}>
                <Sparkles size={14} /> AI STAR Answer Framework
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {starHint}
              </p>
            </div>
          </motion.div>
        ))}

        {questions.length === 0 && (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '40px' }}>
            <HelpCircle size={40} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
            <p style={{ color: 'var(--text-secondary)' }}>No specific questions for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewPrepTab;
