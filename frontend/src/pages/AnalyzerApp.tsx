import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Briefcase, ChevronRight, Loader2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import Dashboard from '../components/Dashboard';
import styles from './AnalyzerApp.module.css';

const RESUME_KEYWORDS = [
  'experience', 'education', 'skills', 'projects', 'resume', 'email', 'phone',
  'employment', 'internship', 'college', 'university', 'developer', 'engineering',
  'java', 'react', 'python', 'sql', 'node', 'javascript', 'typescript'
];

const validateResumeText = (text: string) => {
  const normalized = text.toLowerCase().replace(/\s+/g, ' ').trim();

  if (!normalized || normalized.length < 120) {
    return 'This does not look like a proper resume. Please upload a real resume with experience, education, skills, or project details.';
  }

  const score = RESUME_KEYWORDS.reduce((count, keyword) => {
    return count + (normalized.includes(keyword) ? 1 : 0);
  }, 0);

  if (score < 2) {
    return 'This file appears to be dummy or invalid content. Please upload a real resume or a valid resume text file.';
  }

  return null;
};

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

  const readTextFromFile = (selectedFile: File) => {
    return new Promise<string>((resolve, reject) => {
      if (selectedFile.type === 'application/pdf' || selectedFile.name.toLowerCase().endsWith('.pdf')) {
        resolve('');
        return;
      }

      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Unable to read the file.'));
      reader.readAsText(selectedFile);
    });
  };

  const handleAnalyze = async () => {
    if (!file || !jd) return;

    if (file.type === 'text/plain' || file.name.toLowerCase().endsWith('.txt')) {
      try {
        const text = await readTextFromFile(file);
        const validationMessage = validateResumeText(text);
        if (validationMessage) {
          alert(validationMessage);
          return;
        }
      } catch (error) {
        alert('Unable to read the uploaded file. Please upload a valid resume file.');
        return;
      }
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jd);

    try {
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
        <div className={styles.logo}>AI Resume Analyzer</div>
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
              <div className={styles.pageTopRow}>
                <div>
                  <h1>Analyze Your <span className="gradient-text">Resume</span></h1>
                  <p>Upload your resume &amp; paste a job description to get your AI career report.</p>
                </div>
                <div className={styles.stepsRow}>
                  <div className={`${styles.step} ${styles.stepActive}`}>
                    <div className={styles.stepDot}>1</div>
                    Upload
                  </div>
                  <div className={styles.stepConnector} />
                  <div className={styles.step}>
                    <div className={styles.stepDot}>2</div>
                    Analyze
                  </div>
                  <div className={styles.stepConnector} />
                  <div className={styles.step}>
                    <div className={styles.stepDot}>3</div>
                    Results
                  </div>
                </div>
              </div>
              <div className={styles.divider} />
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
                        onClick={() => setJd("We are looking for a Full Stack Developer with strong experience in React, Node.js, and TypeScript. You should be familiar with Cloud technologies like AWS, Docker, and CI/CD pipelines. Strong communication and problem-solving skills are required.")}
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
                <div className={styles.actionHint}>
                  <span>AI</span>
                  Resume intelligence
                </div>
                <button
                  className={`btn-primary ${styles.analyzeBtn}`}
                  disabled={!file || !jd}
                  onClick={handleAnalyze}
                >
                  Generate AI Analysis <ChevronRight size={18} />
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
              <h2 className="gradient-text">Executing Deep Analysis...</h2>
              <p>Simulating Applicant Tracking System (ATS) parsing and embedding extraction.</p>

              <div className={styles.terminalSim}>
                <div className={styles.termHeader}>
                  <span className={styles.dotRed}></span>
                  <span className={styles.dotYellow}></span>
                  <span className={styles.dotGreen}></span>
                  <span className={styles.termTitle}>ats_simulation.exe</span>
                </div>
                <div className={styles.termBody}>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>&gt; Initializing OCR engine...</motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>&gt; Extracting semantic tokens...</motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>&gt; Vectorizing skills and mapping to JD...</motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>&gt; Checking against top 10% competitor baseline...</motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.0 }} className={styles.activeStep}>&gt; Generating AI recommendations...</motion.div>
                </div>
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
