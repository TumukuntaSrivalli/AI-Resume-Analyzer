import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, FileSearch, Target, Zap } from 'lucide-react';
import styles from './LandingPage.module.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <BrainCircuit className={styles.icon} size={28} />
          <span>Nova AI</span>
        </div>
        <div className={styles.navLinks}>
          <button className="btn-secondary" onClick={() => navigate('/history')}>History</button>
        </div>
      </nav>

      <main className={styles.main}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={styles.hero}
        >
          <div className={styles.badge}>Next-Gen Resume Intelligence</div>
          <h1 className={styles.title}>
            Decode your <span className="gradient-text">Career Potential</span>
          </h1>
          <p className={styles.subtitle}>
            Upload your resume and the target job description. Our advanced AI engine analyzes ATS compatibility, identifies missing skills, and generates a personalized roadmap to land your dream role.
          </p>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button className={`${styles.ctaButton} btn-primary`} onClick={() => navigate('/analyze')}>
              Start Analysis <Zap size={18} />
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className={styles.features}
        >
          <div className="glass-panel">
            <Target className={styles.featureIcon} size={32} />
            <h3>ATS Compatibility</h3>
            <p>Score your resume exactly how applicant tracking systems do.</p>
          </div>
          <div className="glass-panel">
            <FileSearch className={styles.featureIcon} size={32} />
            <h3>Deep Skill Gap Analysis</h3>
            <p>Identify missing keywords and crucial requirements instantly.</p>
          </div>
          <div className="glass-panel">
            <BrainCircuit className={styles.featureIcon} size={32} />
            <h3>AI Roadmap</h3>
            <p>Get an actionable, step-by-step plan to bridge your skill gaps.</p>
          </div>
        </motion.div>
      </main>

      <div className={styles.backgroundGlow}></div>
      <div className={styles.backgroundGlow2}></div>
    </div>
  );
};

export default LandingPage;
