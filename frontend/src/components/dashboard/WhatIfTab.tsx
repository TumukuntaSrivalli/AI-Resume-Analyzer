import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check, ArrowRight, Zap, TrendingUp } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { useTheme } from '../../context/ThemeContext';

const WhatIfTab = ({ result }: { result: any }) => {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const currentScore = result.explainable_match_estimate || result.atsScore || 75;
  const rawItems = result.what_if_simulator || result.whatIfSimulator || [];
  const items = rawItems.map((x: any) => ({
    skill: x.skill,
    potentialGain: x.potential_gain || x.potentialAtsIncrease || 5,
    category: x.category || 'Core Skill'
  }));

  const addedScore = selectedSkills.reduce((acc, skill) => {
    const s = items.find((x: any) => x.skill === skill);
    return acc + (s ? s.potentialGain : 0);
  }, 0);
  const potentialScore = Math.min(100, currentScore + addedScore);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', background: 'var(--primary-subtle)', padding: '4px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
          <Zap size={12} /> SCENARIO MODELING
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '2px 0 8px', letterSpacing: '-0.02em' }}>
          What-If Score Simulator
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Select missing or target skills below to immediately simulate the mathematical uplift to your ATS Compatibility Score.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px', alignItems: 'center' }}>
        
        {/* Skills Selection List */}
        <motion.div className="glass-panel" initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Available Missing Skills</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selectedSkills.length} selected</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {items.map((item: any, i: number) => {
              const isSelected = selectedSkills.includes(item.skill);
              return (
                <div 
                  key={i} 
                  onClick={() => toggleSkill(item.skill)}
                  style={{ 
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                    padding: '14px 16px', 
                    background: isSelected ? 'var(--primary-subtle)' : 'var(--input-bg)', 
                    border: `1px solid ${isSelected ? 'var(--primary)' : 'var(--glass-border)'}`, 
                    borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s',
                    boxShadow: isSelected ? 'var(--shadow-sm)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ 
                      width: '22px', height: '22px', borderRadius: '6px', 
                      border: `1.5px solid ${isSelected ? 'var(--primary)' : 'var(--text-muted)'}`, 
                      display: 'flex', alignItems: 'center', justifyContent: 'center', 
                      background: isSelected ? 'var(--primary)' : 'transparent',
                      color: '#ffffff'
                    }}>
                      {isSelected ? <Check size={14} /> : <Plus size={14} style={{ color: 'var(--text-muted)' }} />}
                    </div>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{item.skill}</span>
                  </div>
                  <span style={{ color: 'var(--success)', fontWeight: 700, fontSize: '0.85rem' }}>
                    +{item.potentialGain}% Match
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Visual Outcome Comparison */}
        <motion.div
          className="glass-panel"
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '36px 24px',
            gap: '24px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '28px', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 120, height: 120, margin: '0 auto 12px' }}>
                <CircularProgressbar 
                  value={currentScore} 
                  text={`${currentScore}%`}
                  styles={buildStyles({ 
                    pathColor: 'var(--text-muted)', 
                    textColor: isDark ? '#94a3b8' : '#64748b',
                    trailColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(203, 213, 225, 0.5)',
                    textSize: '22px'
                  })}
                />
              </div>
              <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Current Baseline</p>
            </div>

            <ArrowRight size={32} style={{ color: 'var(--primary)', opacity: 0.7 }} />

            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 140, height: 140, margin: '0 auto 12px' }}>
                <CircularProgressbar 
                  value={potentialScore} 
                  text={`${potentialScore}%`}
                  styles={buildStyles({ 
                    pathColor: selectedSkills.length > 0 ? 'var(--success)' : 'var(--primary)', 
                    textColor: isDark ? '#f8fafc' : '#0f172a',
                    trailColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(203, 213, 225, 0.5)',
                    pathTransitionDuration: 0.6,
                    textSize: '24px'
                  })}
                />
              </div>
              <p style={{ fontWeight: 700, fontSize: '1rem', color: selectedSkills.length > 0 ? 'var(--success)' : 'var(--text-primary)' }}>
                Simulated Score
              </p>
            </div>
          </div>

          <div style={{ 
            width: '100%', 
            padding: '16px', 
            borderRadius: '10px', 
            background: selectedSkills.length > 0 ? 'var(--success-subtle)' : 'var(--primary-subtle)',
            border: `1px solid ${selectedSkills.length > 0 ? 'var(--success-border)' : 'var(--primary-border)'}`,
            textAlign: 'center'
          }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: selectedSkills.length > 0 ? 'var(--success)' : 'var(--primary)', fontSize: '0.9rem' }}>
              <TrendingUp size={16} />
              {selectedSkills.length > 0 ? `+${addedScore}% Projected Gain in Match Quality` : 'Select skills on the left to simulate impact'}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WhatIfTab;
