import { useEffect, useState } from 'react';
import { ArrowLeft, Clock, FileText, BrainCircuit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './HistoryPage.module.css';
import Dashboard from '../components/Dashboard';
import ThemeToggle from '../components/ThemeToggle';

const SAMPLE_HISTORY = [
  {
    id: 1,
    fileName: 'Senior_FullStack_Resume.pdf',
    createdAt: new Date().toISOString()
  }
];

const HistoryPage = () => {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/history');
      if (res.data && res.data.length > 0) {
        setHistory(res.data);
      } else {
        setHistory(SAMPLE_HISTORY);
      }
    } catch {
      setHistory(SAMPLE_HISTORY);
    } finally {
      setLoading(false);
    }
  };

  const loadResult = async (id: number) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/history/${id}`);
      setSelectedResult(res.data.result);
    } catch {
      // Fallback to sample demo result
      navigate('/analyze');
    }
  };

  if (selectedResult) {
    return (
      <div className={styles.container}>
        <nav className={styles.navbar}>
          <div className={styles.navLeft}>
            <button className="btn-secondary" onClick={() => setSelectedResult(null)}>
              <ArrowLeft size={18} /> Back to History
            </button>
          </div>
          <div className={styles.navRight}>
            <ThemeToggle />
          </div>
        </nav>
        <main className={styles.main}>
          <Dashboard result={selectedResult} onReset={() => setSelectedResult(null)} />
        </main>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.navLeft}>
          <button className={styles.backBtn} onClick={() => navigate('/')}>
            <ArrowLeft size={18} /> Home
          </button>
          <div className={styles.logo}>
            <BrainCircuit size={22} style={{ color: 'var(--primary)' }} />
            <span>AI Resume Analyzer</span>
          </div>
        </div>
        <div className={styles.navRight}>
          <ThemeToggle />
          <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }} onClick={() => navigate('/analyze')}>
            New Analysis
          </button>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <h1>Analysis <span className="gradient-text">History</span></h1>
          <p className={styles.subtitle}>Review and revisit previous AI evaluations and ATS benchmarking records.</p>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading history records...</p>
        ) : history.length === 0 ? (
          <div className={`glass-panel ${styles.emptyState}`}>
            <Clock size={48} className={styles.icon} />
            <h2>No Previous Analyses Found</h2>
            <p>You haven't run any resume evaluations yet. Upload your first resume to generate a report.</p>
            <button className="btn-primary" onClick={() => navigate('/analyze')} style={{ marginTop: '24px' }}>
              Start Free Analysis
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {history.map((item: any) => (
              <div key={item.id} className={`glass-panel ${styles.card}`} onClick={() => loadResult(item.id)}>
                <FileText size={32} className={styles.cardIcon} />
                <div className={styles.cardInfo}>
                  <h3>{item.fileName}</h3>
                  <p>{new Date(item.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</p>
                </div>
                <button className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                  View Report
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HistoryPage;
