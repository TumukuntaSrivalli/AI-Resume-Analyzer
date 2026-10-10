import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareText, Terminal, Users } from 'lucide-react';

const InterviewPrepTab = ({ result }: { result: any }) => {
  const [activeCategory, setActiveCategory] = useState<'technical' | 'behavioral' | 'hr'>('technical');

  const questions = result.interviewQuestions[activeCategory] || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Interview Readiness Predictor</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Generated technical, behavioral, and HR questions based on your specific resume gaps and JD.</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <button className={activeCategory === 'technical' ? 'btn-primary' : 'btn-secondary'} onClick={() => setActiveCategory('technical')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Terminal size={18}/> Technical</button>
        <button className={activeCategory === 'behavioral' ? 'btn-primary' : 'btn-secondary'} onClick={() => setActiveCategory('behavioral')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MessageSquareText size={18}/> Behavioral</button>
        <button className={activeCategory === 'hr' ? 'btn-primary' : 'btn-secondary'} onClick={() => setActiveCategory('hr')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Users size={18}/> HR / Culture</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {questions.map((q: string, i: number) => (
          <motion.div key={i} className="glass-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Q{i+1}.</span> {q}
            </h3>
            
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderLeft: '2px solid var(--secondary)', borderRadius: '0 8px 8px 0' }}>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '0.05em' }}>AI STAR Answer Builder Hint</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{result.interviewQuestions.starHints}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default InterviewPrepTab;
