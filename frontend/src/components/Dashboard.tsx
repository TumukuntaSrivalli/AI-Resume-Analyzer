import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Download, RefreshCcw, CheckCircle, AlertTriangle, Lightbulb, TrendingUp, Map, ShieldAlert } from 'lucide-react';
import SkillRadarChart from './RadarChart';
import styles from './Dashboard.module.css';
import { motion } from 'framer-motion';

interface DashboardProps {
  result: any;
  onReset: () => void;
}

const ScoreRing = ({ value, label, color }: { value: number, label: string, color: string }) => (
  <div className={styles.scoreRing}>
    <div style={{ width: 120, height: 120 }}>
      <CircularProgressbar 
        value={value} 
        text={`${value}%`}
        styles={buildStyles({
          pathColor: color,
          textColor: '#fff',
          trailColor: 'rgba(255,255,255,0.1)',
          pathTransitionDuration: 1.5,
        })}
      />
    </div>
    <span className={styles.scoreLabel}>{label}</span>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ result, onReset }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'var(--success)';
    if (score >= 60) return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <h1 className="gradient-text">Analysis Complete</h1>
          <p className={styles.subtitle}>Here is your comprehensive AI resume review.</p>
        </div>
        <div className={styles.actions}>
          <button className="btn-secondary" onClick={() => window.print()}>
            <Download size={18} /> Export PDF
          </button>
          <button className="btn-primary" onClick={onReset}>
            <RefreshCcw size={18} /> New Analysis
          </button>
        </div>
      </header>

      <div className={styles.scoresGrid}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={`glass-panel ${styles.scoreCard}`}>
          <ScoreRing value={result.atsScore} label="ATS Compatibility" color={getScoreColor(result.atsScore)} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`glass-panel ${styles.scoreCard}`}>
          <ScoreRing value={result.matchPercentage} label="Job Match" color={getScoreColor(result.matchPercentage)} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className={`glass-panel ${styles.scoreCard}`}>
          <ScoreRing value={result.healthScore} label="Resume Health" color={getScoreColor(result.healthScore)} />
        </motion.div>
      </div>

      <div className={styles.mainGrid}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="glass-panel">
          <h2 className={styles.panelTitle}><TrendingUp className="icon-primary" /> Skill Match Radar</h2>
          <SkillRadarChart matched={result.matchedSkills} missing={result.missingSkills} />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className={`glass-panel ${styles.skillsPanel}`}>
          <h2 className={styles.panelTitle}><CheckCircle className="icon-success" /> Key Skills Detected</h2>
          <div className={styles.badges}>
            {result.matchedSkills.map((skill: string, i: number) => (
              <span key={i} className={styles.badgeSuccess}>{skill}</span>
            ))}
          </div>

          <h2 className={`${styles.panelTitle} ${styles.mt4}`}><AlertTriangle className="icon-warning" /> Missing Requirements</h2>
          <div className={styles.badges}>
            {result.missingSkills.map((skill: string, i: number) => (
              <span key={i} className={styles.badgeWarning}>{skill}</span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className={styles.grid2}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-panel">
          <h2 className={styles.panelTitle}><Lightbulb className="icon-primary" /> AI Improvement Suggestions</h2>
          <ul className={styles.list}>
            {result.improvementSuggestions.map((sug: string, i: number) => (
              <li key={i}>{sug}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-panel">
          <h2 className={styles.panelTitle}><ShieldAlert className="icon-secondary" /> Section Analysis</h2>
          <div className={styles.sectionAnalysis}>
            <p><strong>Summary:</strong> {result.sectionAnalysis.summary}</p>
            <p><strong>Experience:</strong> {result.sectionAnalysis.experience}</p>
            <p><strong>Education:</strong> {result.sectionAnalysis.education}</p>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className={`glass-panel ${styles.roadmapPanel}`}>
        <h2 className={styles.panelTitle}><Map className="icon-primary" /> Personalized Career Roadmap</h2>
        <div className={styles.roadmap}>
          {result.roadmap.map((step: string, i: number) => (
            <div key={i} className={styles.roadmapStep}>
              <div className={styles.stepCircle}>{i + 1}</div>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
