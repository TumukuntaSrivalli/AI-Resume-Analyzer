import { useState } from 'react';
import { 
  Edit3, Sparkles, Copy, Check, Download, Trash2, 
  HelpCircle, ArrowRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';

interface RewriteResponse {
  original: string;
  rewritten: string;
  style: string;
  changes_made: string[];
  prompt_for_user: string;
}

interface SavedBullet {
  id: string;
  original: string;
  rewritten: string;
  style: string;
  customMetric?: string;
}

export const EditorPage = () => {
  const [bulletText, setBulletText] = useState('Helped build a React frontend and connected it to a backend database.');
  const [roleTarget, setRoleTarget] = useState('Full-Stack Engineer');
  const [style, setStyle] = useState<'achievement_focused' | 'technical' | 'concise' | 'entry_level'>('achievement_focused');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RewriteResponse | null>(null);
  const [customMetricInput, setCustomMetricInput] = useState('');
  const [savedBullets, setSavedBullets] = useState<SavedBullet[]>([]);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const sampleBullets = [
    'Helped build a React frontend and connected it to a backend database.',
    'Responsible for fixing bugs in the Python API service.',
    'Created a machine learning model to predict customer churn.',
    'Worked on moving Docker containers to AWS cloud.'
  ];

  const handleRewrite = async () => {
    if (!bulletText.trim()) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await apiClient.post('/resumes/rewrite', {
        bullet_text: bulletText,
        role_target: roleTarget,
        style: style
      });
      setResult(res.data);
      setCustomMetricInput('');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to rewrite bullet. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const currentFinalBullet = () => {
    if (!result) return '';
    if (customMetricInput.trim()) {
      return result.rewritten.replace(/\[\d+%?|\d+x\]/g, customMetricInput.trim());
    }
    return result.rewritten;
  };

  const handleCopy = () => {
    const textToCopy = currentFinalBullet();
    if (!textToCopy) return;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (!result) return;
    const newBullet: SavedBullet = {
      id: Date.now().toString(),
      original: result.original,
      rewritten: currentFinalBullet(),
      style: result.style,
      customMetric: customMetricInput
    };
    setSavedBullets([newBullet, ...savedBullets]);
  };

  const handleDeleteSaved = (id: string) => {
    setSavedBullets(savedBullets.filter((b) => b.id !== id));
  };

  const handleExportMarkdown = () => {
    if (savedBullets.length === 0) return;
    const content = savedBullets
      .map((b, idx) => `### Bullet ${idx + 1} (${b.style})\n- **Original:** ${b.original}\n- **Optimized:** ${b.rewritten}\n`)
      .join('\n');
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kaushal-marg-resume-bullets.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Header Breadcrumb & Sanskrit Title */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'var(--primary-glow)', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '16px' }}>
            <Edit3 size={14} />
            <span>Vikās • विकास — Quantified Impact Bullet Refiner</span>
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 12px 0' }}>
            Resume Bullet Point Optimizer
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '780px', lineHeight: 1.6, margin: 0 }}>
            Transform passive duty descriptions into high-signal engineering statements. Following the Google X-Y-Z formula (Accomplished [X], as measured by [Y], by doing [Z]).
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
          {/* Left Column: Input Form & Styles */}
          <div>
            <div style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: 'var(--card-shadow)',
              marginBottom: '24px'
            }}>
              {/* Target Role & Style */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                    TARGET ROLE
                  </label>
                  <input
                    type="text"
                    value={roleTarget}
                    onChange={(e) => setRoleTarget(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-alt)',
                      color: 'var(--text-main)',
                      fontSize: '0.9rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                    OPTIMIZATION STYLE
                  </label>
                  <select
                    value={style}
                    onChange={(e: any) => setStyle(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-alt)',
                      color: 'var(--text-main)',
                      fontSize: '0.9rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  >
                    <option value="achievement_focused">Achievement-Focused (X-Y-Z)</option>
                    <option value="technical">Technical Depth & Architecture</option>
                    <option value="concise">Concise & Direct (No Fluff)</option>
                    <option value="entry_level">Entry-Level / Project-Focused</option>
                  </select>
                </div>
              </div>

              {/* Bullet Input */}
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
                  YOUR CURRENT BULLET POINT
                </label>
                <textarea
                  rows={4}
                  value={bulletText}
                  onChange={(e) => setBulletText(e.target.value)}
                  placeholder="Paste an existing bullet from your resume..."
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-alt)',
                    color: 'var(--text-main)',
                    fontSize: '0.95rem',
                    lineHeight: 1.5,
                    fontFamily: 'inherit',
                    outline: 'none',
                    resize: 'vertical',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Sample Prompts */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '6px' }}>
                  OR TRY A SAMPLE BULLET:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {sampleBullets.map((sample, idx) => (
                    <button
                      key={idx}
                      onClick={() => setBulletText(sample)}
                      style={{
                        background: 'var(--bg-alt)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        padding: '6px 10px',
                        textAlign: 'left',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        transition: 'background 0.2s ease'
                      }}
                    >
                      "{sample}"
                    </button>
                  ))}
                </div>
              </div>

              <button
                className="btn-primary"
                onClick={handleRewrite}
                disabled={loading || !bulletText.trim()}
                style={{
                  width: '100%',
                  padding: '13px 20px',
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <Sparkles size={16} />
                {loading ? 'Refining Bullet Statement...' : 'Optimize Bullet Point'}
              </button>

              {errorMsg && (
                <div style={{ marginTop: '12px', color: '#EF4444', fontSize: '0.85rem' }}>
                  {errorMsg}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Comparison Card & Bullet Bank */}
          <div>
            {result ? (
              <div style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: 'var(--card-shadow)',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary)', fontWeight: 700 }}>
                    Optimized Statement • {result.style.replace('_', ' ')}
                  </div>
                  <span style={{
                    padding: '3px 8px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    background: 'rgba(16, 185, 129, 0.12)',
                    color: '#10B981'
                  }}>
                    Rule-Based Refinement
                  </span>
                </div>

                {/* Before / After */}
                <div style={{ marginBottom: '16px', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-alt)', fontSize: '0.88rem' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '4px' }}>ORIGINAL:</div>
                  <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>"{result.original}"</div>
                </div>

                <div style={{ marginBottom: '20px', padding: '16px', borderRadius: '10px', background: 'var(--primary-glow)', border: '1px solid var(--primary)', fontSize: '1rem', lineHeight: 1.6, fontWeight: 600 }}>
                  <div style={{ color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '6px' }}>REFINED STATEMENT:</div>
                  <div>"{currentFinalBullet()}"</div>
                </div>

                {/* Honest metric prompt */}
                {result.prompt_for_user && (
                  <div style={{
                    background: 'var(--bg-alt)',
                    border: '1px dashed var(--primary)',
                    borderRadius: '10px',
                    padding: '14px 16px',
                    marginBottom: '20px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '6px' }}>
                      <HelpCircle size={14} /> HONEST METRIC INQUIRY:
                    </div>
                    <p style={{ margin: '0 0 10px 0', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                      {result.prompt_for_user}
                    </p>
                    <input
                      type="text"
                      value={customMetricInput}
                      onChange={(e) => setCustomMetricInput(e.target.value)}
                      placeholder="e.g. 35% latency reduction, 500+ daily users, 2 weeks ahead"
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--card-bg)',
                        color: 'var(--text-main)',
                        fontSize: '0.88rem',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                )}

                {/* Changes Made */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px' }}>
                    WHY THIS IS STRONGER:
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.85rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {result.changes_made.map((change, idx) => (
                      <li key={idx}>{change}</li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    onClick={handleCopy}
                    style={{
                      flex: 1,
                      padding: '10px 16px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-alt)',
                      color: 'var(--text-main)',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      fontSize: '0.88rem'
                    }}
                  >
                    {copied ? <Check size={14} style={{ color: '#10B981' }} /> : <Copy size={14} />}
                    {copied ? 'Copied!' : 'Copy Statement'}
                  </button>

                  <button
                    onClick={handleSave}
                    className="btn-primary"
                    style={{
                      flex: 1,
                      padding: '10px 16px',
                      fontSize: '0.88rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    Save to Bank <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                background: 'var(--card-bg)',
                border: '1px dashed var(--border-color)',
                borderRadius: '16px',
                marginBottom: '24px'
              }}>
                <Edit3 size={40} style={{ color: 'var(--primary)', marginBottom: '16px', opacity: 0.7 }} />
                <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: 700 }}>
                  No Bullet Selected
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
                  Enter a bullet statement or choose a sample on the left to see instant X-Y-Z optimization.
                </p>
              </div>
            )}

            {/* Saved Bullet Bank */}
            <div style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '20px 24px',
              boxShadow: 'var(--card-shadow)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>
                  Saved Bullet Bank ({savedBullets.length})
                </h4>
                {savedBullets.length > 0 && (
                  <button
                    onClick={handleExportMarkdown}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      color: 'var(--primary)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Download size={14} /> Export .md
                  </button>
                )}
              </div>

              {savedBullets.length === 0 ? (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  No bullets saved yet. Save optimized statements here to export to Markdown.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {savedBullets.map((b) => (
                    <div
                      key={b.id}
                      style={{
                        background: 'var(--bg-alt)',
                        borderRadius: '8px',
                        padding: '12px 14px',
                        fontSize: '0.85rem',
                        position: 'relative'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <div style={{ color: 'var(--text-main)', lineHeight: 1.5, fontWeight: 500 }}>
                          "{b.rewritten}"
                        </div>
                        <button
                          onClick={() => handleDeleteSaved(b.id)}
                          aria-label="Delete saved bullet"
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            color: 'var(--text-muted)'
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Honesty Notice */}
        <div style={{
          marginTop: '48px',
          padding: '18px 24px',
          borderRadius: '12px',
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          lineHeight: 1.6
        }}>
          <strong>Honesty Notice • निष्ठा:</strong> We adhere to the strict principle of never inventing metrics, degrees, or false technical achievements. If your bullet lacks quantification, our system prompts you with guided questions rather than inserting fabricated data.
        </div>
      </main>
    </div>
  );
};

export default EditorPage;
