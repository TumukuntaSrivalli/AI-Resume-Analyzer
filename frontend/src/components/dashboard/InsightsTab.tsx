import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Eye } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';

const InsightsTab = ({ result }: { result: any }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}><Scan className="icon-primary"/> ATS Parsing Simulation</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>How Applicant Tracking Systems read your resume.</p>
        
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <div style={{ width: 120, height: 120 }}>
            <CircularProgressbar 
              value={result.atsSimulation.parsingConfidence} 
              text={`${result.atsSimulation.parsingConfidence}%`}
              styles={buildStyles({ pathColor: 'var(--success)', textColor: '#fff' })}
            />
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ color: 'var(--text-secondary)' }}>Parsing Confidence</h4>
            <p style={{ marginBottom: '16px' }}>High confidence means ATS systems can easily extract your data without errors.</p>
            
            <h4 style={{ color: 'var(--warning)', marginTop: '8px' }}>Formatting Issues Detected:</h4>
            <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {result.atsSimulation.formattingIssues.map((item: string, i: number) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        </div>
      </motion.div>

      <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}><Eye className="icon-secondary"/> Recruiter 6-Second View</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>What a human recruiter notices in a quick scan.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Target Role Recognized</span>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{result.recruiterView.targetRole}</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Experience Level</span>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{result.recruiterView.experience}</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--success)', textTransform: 'uppercase' }}>Major Strength</span>
            <p style={{ fontSize: '1rem' }}>{result.recruiterView.majorStrength}</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--danger)', textTransform: 'uppercase' }}>Major Concern</span>
            <p style={{ fontSize: '1rem' }}>{result.recruiterView.majorConcern}</p>
          </div>
        </div>
      </motion.div>

    </div>
  );
};

export default InsightsTab;
