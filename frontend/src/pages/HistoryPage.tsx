import React, { useEffect, useState } from 'react';
import { ArrowLeft, Clock, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './HistoryPage.module.css';
import Dashboard from '../components/Dashboard';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/history');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadResult = async (id: number) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/history/${id}`);
      setSelectedResult(res.data.result);
    } catch (err) {
      console.error(err);
    }
  };

  if (selectedResult) {
    return (
      <div className={styles.container}>
        <nav className={styles.navbar}>
          <button className="btn-secondary" onClick={() => setSelectedResult(null)}>
            <ArrowLeft size={20} /> Back to History
          </button>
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
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          <ArrowLeft size={20} /> Back to Home
        </button>
        <div className={styles.logo}>AI Resume Analyzer</div>
      </nav>

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <h1>Past <span className="gradient-text">Analyses</span></h1>
          <p className={styles.subtitle}>Review and revisit your previous AI resume analyses.</p>
        </div>

        {loading ? (
          <p>Loading history...</p>
        ) : history.length === 0 ? (
          <div className={`glass-panel ${styles.emptyState}`}>
            <Clock size={48} className={styles.icon} />
            <h2>No history found</h2>
            <p>You haven't analyzed any resumes yet.</p>
            <button className="btn-primary" onClick={() => navigate('/analyze')} style={{ marginTop: '24px' }}>
              Start Analysis
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {history.map((item: any) => (
              <div key={item.id} className={`glass-panel ${styles.card}`} onClick={() => loadResult(item.id)}>
                <FileText size={32} className={styles.cardIcon} />
                <div className={styles.cardInfo}>
                  <h3>{item.fileName}</h3>
                  <p>{new Date(item.createdAt).toLocaleString()}</p>
                </div>
                <button className="btn-secondary">View</button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HistoryPage;
