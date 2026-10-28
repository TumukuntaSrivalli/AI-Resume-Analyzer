import { useEffect, useState } from 'react';
import { ArrowLeft, Clock, FileText, Trash2, RotateCcw, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';
import styles from './HistoryPage.module.css';
import Dashboard from '../components/Dashboard';

interface AnalysisHistoryItem {
  id: number;
  resume_id?: number;
  job_title?: string;
  explainable_match_estimate: number;
  mode: string;
  created_at?: string;
}

const HistoryPage = () => {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await apiClient.get('/analyses');
      setHistory(Array.isArray(res.data) ? res.data : []);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to load past analyses from server.');
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  const loadResult = async (id: number) => {
    try {
      const res = await apiClient.get(`/analyses/${id}`);
      setSelectedResult(res.data);
    } catch (err: any) {
      alert(`Could not load report #${id}: ${err.message || 'Unknown error'}`);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (!window.confirm(`Delete analysis record #${id}?`)) return;
    try {
      await apiClient.delete(`/analyses/${id}`);
      setHistory((prev) => prev.filter((item) => item.id !== id));
      if (selectedResult?.id === id) {
        setSelectedResult(null);
      }
    } catch (err: any) {
      alert(`Delete failed: ${err.message}`);
    }
  };

  if (selectedResult) {
    return (
      <div className={styles.container}>
        <Navbar />
        <div style={{ maxWidth: '1200px', margin: '20px auto 0', padding: '0 24px' }}>
          <button className="btn-secondary" onClick={() => setSelectedResult(null)}>
            <ArrowLeft size={16} /> Back to Analysis History
          </button>
        </div>
        <main className={styles.main}>
          <Dashboard result={selectedResult} onReset={() => setSelectedResult(null)} />
        </main>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <h1>
            Analysis <span className="gradient-text">History</span>
          </h1>
          <p className={styles.subtitle}>
            Review previous explainable match evaluations and career diagnostic records stored in your local database.
          </p>
        </div>

        {errorMsg && (
          <div
            style={{
              background: 'var(--danger-subtle)',
              border: '1px solid var(--danger-border)',
              color: 'var(--danger)',
              padding: '12px 18px',
              borderRadius: '12px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <AlertTriangle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
            <RotateCcw className="spinning" size={24} style={{ marginBottom: '12px' }} />
            <p>Loading your analysis records...</p>
          </div>
        ) : history.length === 0 ? (
          <div className={`glass-panel ${styles.emptyState}`}>
            <Clock size={48} className={styles.icon} />
            <h2>No Previous Analyses Found</h2>
            <p>
              You haven't run any resume evaluations yet. Upload your resume to evaluate skills, compute explainable scores, and generate learning roadmaps.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
              <button className="btn-primary" onClick={() => navigate('/analyze')}>
                Analyze My Resume
              </button>
              <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
                Open Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.grid}>
            {history.map((item) => (
              <div
                key={item.id}
                className={`glass-panel ${styles.card}`}
                onClick={() => loadResult(item.id)}
                style={{ cursor: 'pointer', position: 'relative' }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', width: '100%' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <FileText size={32} className={styles.cardIcon} />
                    <div className={styles.cardInfo}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 4px 0' }}>
                        {item.job_title || 'General Engineering Analysis'}
                      </h3>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                        {item.created_at
                          ? new Date(item.created_at).toLocaleDateString(undefined, {
                              dateStyle: 'medium',
                              timeStyle: 'short'
                            })
                          : `Analysis #${item.id}`}
                      </p>
                    </div>
                  </div>

                  <button
                    className="btn-secondary"
                    title="Delete record"
                    style={{ padding: '6px', border: 'none', color: 'var(--danger)' }}
                    onClick={(e) => handleDelete(e, item.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '16px',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border-color)',
                    width: '100%'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldCheck size={14} style={{ color: 'var(--primary)' }} />
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                      {item.mode || 'rule-based'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)' }}>
                      {item.explainable_match_estimate}% Match
                    </span>
                    <button className="btn-secondary" style={{ padding: '4px 12px', fontSize: '0.75rem' }}>
                      View Report
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HistoryPage;
