import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RefreshCcw, LayoutDashboard, Target, Activity, Scan, Briefcase, MessageSquareText, Sparkles, Map } from 'lucide-react';
import styles from './Dashboard.module.css';

// Tabs
import OverviewTab from './dashboard/OverviewTab';
import SkillGapTab from './dashboard/SkillGapTab';
import WhatIfTab from './dashboard/WhatIfTab';
import ResumeXRayTab from './dashboard/ResumeXRayTab';
import InsightsTab from './dashboard/InsightsTab';
import InterviewPrepTab from './dashboard/InterviewPrepTab';
import ImprovementsTab from './dashboard/ImprovementsTab';

interface DashboardProps {
  result: any;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Skill Gap', icon: Target },
    { name: 'What-If Simulator', icon: Activity },
    { name: 'Resume X-Ray', icon: Scan },
    { name: 'ATS & Recruiter', icon: Briefcase },
    { name: 'Interview Prep', icon: MessageSquareText },
    { name: 'Fix My Resume', icon: Sparkles }
  ];

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar Navigation */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>Career Intelligence</h2>
        </div>
        <nav className={styles.navMenu}>
          {tabs.map(tab => (
            <button 
              key={tab.name}
              className={`${styles.navItem} ${activeTab === tab.name ? styles.navItemActive : ''}`}
              onClick={() => setActiveTab(tab.name)}
            >
              <tab.icon size={18} className={activeTab === tab.name ? 'icon-primary' : ''} />
              {tab.name}
            </button>
          ))}
        </nav>
        <div className={styles.sidebarFooter}>
          <button className="btn-secondary" style={{ width: '100%', marginBottom: '12px' }} onClick={() => window.print()}>
            <Download size={16} /> Export Report
          </button>
          <button className="btn-secondary" style={{ width: '100%', border: '1px solid var(--danger)', color: 'var(--danger)' }} onClick={onReset}>
            <RefreshCcw size={16} /> New Analysis
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={styles.mainContent}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            style={{ width: '100%', height: '100%' }}
          >
            {activeTab === 'Overview' && <OverviewTab result={result} setActiveTab={setActiveTab} />}
            {activeTab === 'Skill Gap' && <SkillGapTab result={result} />}
            {activeTab === 'What-If Simulator' && <WhatIfTab result={result} />}
            {activeTab === 'Resume X-Ray' && <ResumeXRayTab result={result} />}
            {activeTab === 'ATS & Recruiter' && <InsightsTab result={result} />}
            {activeTab === 'Interview Prep' && <InterviewPrepTab result={result} />}
            {activeTab === 'Fix My Resume' && <ImprovementsTab result={result} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Dashboard;
