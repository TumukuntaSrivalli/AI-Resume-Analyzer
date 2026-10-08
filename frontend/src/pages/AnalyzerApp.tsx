import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Briefcase, ChevronRight, Loader2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import Dashboard from '../components/Dashboard';
import styles from './AnalyzerApp.module.css';

const AnalyzerApp = () => {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const navigate = useNavigate();

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'], 'text/plain': ['.txt'] },
    maxFiles: 1
  });

  const handleAnalyze = async () => {
    if (!file || !jd) return;
    
    setLoading(true);
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jd);

    try {
      // Point to backend server
      const res = await axios.post('http://localhost:5000/api/analyze', formData);
      setResult(res.data.result);
    } catch (err) {
      console.error(err);
      alert('Analysis failed. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          <ArrowLeft size={20} /> Back
        </button>
        <div className={styles.logo}>Nova AI Analyzer</div>
      </nav>

      <main className={styles.main}>
        <AnimatePresence mode="wait">
          {!result && !loading && (
            <motion.div 
              key="input"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className={styles.inputSection}
            >
              <div className={styles.grid}>
                <div className={`glass-panel ${styles.panel}`}>
                  <div className={styles.panelHeader}>
                    <FileText className={styles.icon} />
                    <h2>Upload Resume</h2>
                  </div>
                  <div 
                    {...getRootProps()} 
                    className={`${styles.dropzone} ${isDragActive ? styles.dropzoneActive : ''} ${file ? styles.dropzoneFilled : ''}`}
                  >
                    <input {...getInputProps()} />
                    {file ? (
                      <div className={styles.fileInfo}>
                        <FileText size={48} className={styles.fileIcon} />
                        <p>{file.name}</p>
                        <button className="btn-secondary" onClick={(e) => { e.stopPropagation(); setFile(null); }}>Remove</button>
                      </div>
                    ) : (
                      <div className={styles.dropContent}>
                        <Upload size={48} className={styles.uploadIcon} />
                        <p>Drag & drop your resume here</p>
                        <span>Supports PDF, DOCX, TXT (Max 5MB)</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className={`glass-panel ${styles.panel}`}>
                  <div className={styles.panelHeader}>
                    <Briefcase className={styles.icon} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                      <h2>Target Job Description</h2>
                      <button 
                        className="btn-secondary" 
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                        onClick={() => setJd("We are looking for a Full Stack Developer with strong experience in React, Node.js, and TypeScript. You should be familiar with Cloud technologies like AWS and containerization using Docker. Experience with GraphQL and CI/CD pipelines is a huge plus. You will be responsible for building scalable web applications and mentoring junior developers.")}
                      >
                        Load Demo JD
                      </button>
                    </div>
                  </div>
                  <textarea 
                    className={styles.textarea}
                    placeholder="Paste the job description here..."
                    value={jd}
                    onChange={(e) => setJd(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.actionRow}>
                <button 
                  className={`btn-primary ${styles.analyzeBtn}`} 
                  disabled={!file || !jd}
                  onClick={handleAnalyze}
                >
                  Generate AI Analysis <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {loading && (
            <motion.div 
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={styles.loadingSection}
            >
              <Loader2 className={styles.spinner} size={64} />
              <h2 className="gradient-text">Analyzing your career profile...</h2>
              <p>Extracting text, evaluating ATS rules, and identifying skill gaps.</p>
              
              <div className={styles.progressSteps}>
                <div className={styles.step}>✓ Parsing document</div>
                <div className={styles.step}>✓ Matching skills with Deep Learning</div>
                <div className={`${styles.step} ${styles.activeStep}`}>⟳ Generating recommendations</div>
              </div>
            </motion.div>
          )}

          {result && !loading && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.dashboardContainer}
            >
              <Dashboard result={result} onReset={() => setResult(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AnalyzerApp;
