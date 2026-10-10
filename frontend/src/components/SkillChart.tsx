import React from 'react';
import { motion } from 'framer-motion';
import styles from './SkillChart.module.css';

interface SkillChartProps {
  matched: string[];
  missing: string[];
}

const SkillChart: React.FC<SkillChartProps> = ({ matched, missing }) => {
  const data = [
    ...matched.map(skill => ({ skill, score: 100, isMatched: true })),
    ...missing.map(skill => ({ skill, score: 20, isMatched: false }))
  ].slice(0, 8); // Max 8 bars

  return (
    <div className={styles.chartContainer}>
      {data.map((item, index) => (
        <div key={index} className={styles.barWrapper}>
          <div className={styles.barBackground}>
            <motion.div 
              className={`${styles.barFill} ${item.isMatched ? styles.matched : styles.missing}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: `${item.score}%`, opacity: 1 }}
              transition={{ 
                duration: 1.5, 
                delay: index * 0.1, 
                ease: "easeOut",
                type: "spring",
                bounce: 0.4
              }}
            >
              {/* Ripple / Glow effect */}
              <motion.div 
                className={styles.ripple}
                animate={{ y: ['100%', '-100%'] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear", delay: index * 0.2 }}
              />
            </motion.div>
          </div>
          <span className={styles.label}>{item.skill}</span>
        </div>
      ))}
    </div>
  );
};

export default SkillChart;
