import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';

const WhatIfTab = ({ result }: { result: any }) => {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  
  const currentScore = result.atsScore;
  const potentialScore = currentScore + selectedSkills.reduce((acc, skill) => {
    const s = result.whatIfSimulator.find((x: any) => x.skill === skill);
    return acc + (s ? s.potentialAtsIncrease : 0);
  }, 0);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>What-If Score Simulator</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Select missing skills to estimate how learning them would improve your ATS Score.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
        <motion.div className="glass-panel" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 style={{ marginBottom: '24px' }}>Select Skills to Learn</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {result.whatIfSimulator.map((item: any, i: number) => {
              const isSelected = selectedSkills.includes(item.skill);
              return (
                <div 
                  key={i} 
                  onClick={() => toggleSkill(item.skill)}
                  style={{ 
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                    padding: '16px', background: isSelected ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255,255,255,0.05)', 
                    border: `1px solid ${isSelected ? 'var(--primary)' : 'rgba(255,255,255,0.1)'}`, 
                    borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' 
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '4px', border: '1px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: isSelected ? 'var(--primary)' : 'transparent' }}>
                      {isSelected && <Plus size={16} color="#fff" />}
                    </div>
                    <span style={{ fontWeight: 600 }}>{item.skill}</span>
                  </div>
                  <span style={{ color: 'var(--success)' }}>+{item.potentialAtsIncrease}% ATS Match</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '32px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 150, height: 150, margin: '0 auto 16px' }}>
              <CircularProgressbar 
                value={currentScore} 
                text={`${currentScore}%`}
                styles={buildStyles({ pathColor: 'var(--text-secondary)', textColor: 'var(--text-secondary)' })}
              />
            </div>
            <p style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Current Score</p>
          </div>

          <ArrowRight size={48} color="var(--primary)" opacity={0.5} />

          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 180, height: 180, margin: '0 auto 16px' }}>
              <CircularProgressbar 
                value={potentialScore} 
                text={`${potentialScore}%`}
                styles={buildStyles({ 
                  pathColor: selectedSkills.length > 0 ? 'var(--success)' : 'var(--primary)', 
                  textColor: '#fff',
                  pathTransitionDuration: 0.5 
                })}
              />
            </div>
            <p style={{ fontWeight: 600, fontSize: '1.2rem', color: selectedSkills.length > 0 ? 'var(--success)' : 'var(--text-primary)' }}>Simulated Score</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WhatIfTab;
