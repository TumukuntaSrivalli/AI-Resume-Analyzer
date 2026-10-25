import { useState, useEffect } from 'react';
import { 
  Settings, Moon, Sun, Download, Trash2, CheckCircle2, 
  ShieldCheck, Server, AlertTriangle, RefreshCw
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';
import { apiClient } from '../api';

export const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const [retentionMode, setRetentionMode] = useState<'indefinite' | 'session'>('indefinite');
  const [backendStatus, setBackendStatus] = useState<string>('Checking...');
  const [backendLatency, setBackendLatency] = useState<number | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [clearedSuccess, setClearedSuccess] = useState(false);

  const checkHealth = async () => {
    const start = performance.now();
    try {
      const res = await apiClient.get('/health');
      const elapsed = Math.round(performance.now() - start);
      setBackendStatus(res.data.status === 'ok' ? 'Online & Healthy' : 'Degraded');
      setBackendLatency(elapsed);
    } catch {
      setBackendStatus('Offline / Unreachable');
      setBackendLatency(null);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const handleExportData = async () => {
    let analyses = [];
    try {
      const res = await apiClient.get('/analyses');
      analyses = res.data;
    } catch (e) {
      console.warn('Could not fetch server analyses for backup:', e);
    }

    const backupData = {
      exported_at: new Date().toISOString(),
      platform: 'Kaushal Marg (कौशल मार्ग)',
      version: '1.0.0',
      theme_preference: theme,
      analyses_history: analyses,
      portfolio_items: JSON.parse(localStorage.getItem('kaushal_portfolio_items') || '[]'),
      custom_skills: JSON.parse(localStorage.getItem('kaushal_skills_custom') || '[]'),
      rule_engine_weights: {
        skill_coverage: 30,
        experience: 20,
        projects: 15,
        job_requirement_coverage: 15,
        achievement_specificity: 10,
        readability: 10
      }
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kaushal-marg-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearAllData = () => {
    localStorage.removeItem('kaushal_portfolio_items');
    localStorage.removeItem('kaushal_skills_custom');
    localStorage.removeItem('kaushal_current_analysis');
    setShowDeleteModal(false);
    setClearedSuccess(true);
    setTimeout(() => setClearedSuccess(false), 4000);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />

      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Header Breadcrumb & Sanskrit Title */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'var(--primary-glow)', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '16px' }}>
            <Settings size={14} />
            <span>Vyavasthā • व्यवस्था — Configuration & Local Data Control</span>
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 12px 0' }}>
            System Settings & Privacy
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '780px', lineHeight: 1.6, margin: 0 }}>
            Configure your interface, audit backend server health, export your full career progress bundle, or reset all local storage.
          </p>
        </div>

        {clearedSuccess && (
          <div style={{
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            borderRadius: '12px',
            padding: '16px 20px',
            color: '#10B981',
            marginBottom: '28px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <CheckCircle2 size={20} />
            <span>Local storage, custom skills, and cached session data have been cleared successfully.</span>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* Card 1: Appearance & Theme */}
          <div style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            padding: '28px',
            boxShadow: 'var(--card-shadow)'
          }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.2rem', fontWeight: 700 }}>
              Appearance & Dual Theme
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 20px 0' }}>
              Switch between Near-Black Forest Dark (<code style={{ color: '#D7FA75' }}>#121915</code>) and Warm Off-White Light (<code style={{ color: 'var(--primary)' }}>#F5F7F3</code>).
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button
                onClick={() => { if (theme !== 'dark') toggleTheme(); }}
                style={{
                  flex: '1 1 200px',
                  padding: '16px',
                  borderRadius: '12px',
                  border: theme === 'dark' ? '2px solid #D7FA75' : '1px solid var(--border-color)',
                  background: '#121915',
                  color: '#E7EEE8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  fontWeight: 600,
                  fontSize: '0.95rem'
                }}
              >
                <Moon size={18} style={{ color: '#D7FA75' }} /> Near-Black Forest Dark
              </button>

              <button
                onClick={() => { if (theme !== 'light') toggleTheme(); }}
                style={{
                  flex: '1 1 200px',
                  padding: '16px',
                  borderRadius: '12px',
                  border: theme === 'light' ? '2px solid #27372E' : '1px solid var(--border-color)',
                  background: '#F5F7F3',
                  color: '#1D2824',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                }}
              >
                <Sun size={18} style={{ color: '#27372E' }} /> Warm Off-White Light
              </button>
            </div>
          </div>

          {/* Card 2: AI Engine & Server Diagnostic */}
          <div style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            padding: '28px',
            boxShadow: 'var(--card-shadow)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Server size={20} style={{ color: 'var(--primary)' }} />
                Backend Engine Health & Diagnostics
              </h3>
              <button
                onClick={checkHealth}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: 'var(--primary)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <RefreshCw size={14} /> Ping Server
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '16px' }}>
              <div style={{ background: 'var(--bg-alt)', padding: '16px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>API STATUS</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: backendStatus.includes('Online') ? '#10B981' : '#EF4444', marginTop: '4px' }}>
                  {backendStatus}
                </div>
              </div>

              <div style={{ background: 'var(--bg-alt)', padding: '16px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>PING LATENCY</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>
                  {backendLatency !== null ? `${backendLatency} ms` : 'N/A'}
                </div>
              </div>

              <div style={{ background: 'var(--bg-alt)', padding: '16px', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>ANALYSIS ENGINE</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginTop: '4px' }}>
                  Local Rule-Based (Private)
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Engine handles PyMuPDF document extraction, SQLite relational persistence, and exact 6-criteria scoring entirely within your local process.
            </div>
          </div>

          {/* Card 3: Data Export & Retention */}
          <div style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            padding: '28px',
            boxShadow: 'var(--card-shadow)'
          }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Download size={20} style={{ color: 'var(--secondary)' }} />
              Data Ownership & Portability
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 20px 0' }}>
              You own 100% of your career data. Export a complete JSON archive of your parsed resumes, rubric scores, roadmaps, and portfolio evidence at any time.
            </p>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
                LOCAL RETENTION PREFERENCE
              </label>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => setRetentionMode('indefinite')}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '8px',
                    border: retentionMode === 'indefinite' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: retentionMode === 'indefinite' ? 'var(--primary-glow)' : 'var(--bg-alt)',
                    color: 'var(--text-main)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  Indefinite (Save locally across visits)
                </button>
                <button
                  onClick={() => setRetentionMode('session')}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '8px',
                    border: retentionMode === 'session' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: retentionMode === 'session' ? 'var(--primary-glow)' : 'var(--bg-alt)',
                    color: 'var(--text-main)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  Session Only
                </button>
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={handleExportData}
              style={{
                padding: '12px 24px',
                fontSize: '0.92rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Download size={16} /> Export All Data as JSON
            </button>
          </div>

          {/* Card 4: Danger Zone */}
          <div style={{
            background: 'var(--card-bg)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '16px',
            padding: '28px',
            boxShadow: 'var(--card-shadow)'
          }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '1.2rem', fontWeight: 700, color: '#EF4444', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={20} /> Reset & Clear Data
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 20px 0' }}>
              Permanently clears saved portfolio proofs, custom skills, and cached analyses stored in this browser. This action cannot be undone.
            </p>

            <button
              onClick={() => setShowDeleteModal(true)}
              style={{
                padding: '12px 20px',
                borderRadius: '8px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid #EF4444',
                color: '#EF4444',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Trash2 size={16} /> Clear All Local Data
            </button>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '32px',
              maxWidth: '460px',
              width: '100%',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)'
            }}>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '1.25rem', fontWeight: 800 }}>
                Confirm Data Clearance
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.5, margin: '0 0 24px 0' }}>
                Are you sure you want to delete all cached portfolio proofs, saved bullet points, and customized skills? Your uploaded resumes and analyses in the local SQLite database will also be disconnected from this browser session.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'transparent',
                    color: 'var(--text-main)',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleClearAllData}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    background: '#EF4444',
                    border: 'none',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Yes, Clear Everything
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Privacy Commitment */}
        <div style={{
          marginTop: '48px',
          padding: '24px',
          borderRadius: '16px',
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start'
        }}>
          <ShieldCheck size={28} style={{ color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <h4 style={{ margin: '0 0 6px 0', fontSize: '1rem', fontWeight: 700 }}>
              Zero-Surveillance Architecture
            </h4>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Kaushal Marg operates under strict privacy ethics. Resumes are parsed in-memory on your local FastAPI server. We do not sell candidate datasets, track behavioral ad cookies, or use candidate data to train shared public foundation models without consent.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
