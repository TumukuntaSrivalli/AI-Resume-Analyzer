import { useState, useEffect, useRef } from 'react';
import {
  Edit3,
  Sparkles,
  Copy,
  Check,
  Download,
  Trash2,
  Mic,
  MicOff,
  FileText,
  GitCompare,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';

interface SavedBullet {
  id: string;
  original: string;
  rewritten: string;
  style: string;
  customMetric?: string;
}

interface VersionItem {
  id: number;
  resume_id?: number;
  title: string;
  target_role: string;
  style: string;
  content: string;
  change_notes?: string;
  created_at: string;
}

export const EditorPage = () => {
  const [activeTab, setActiveTab] = useState<'bullets' | 'full_resume' | 'versions'>('bullets');

  // Bullet optimizer state
  const [bulletText, setBulletText] = useState('Helped build a React frontend and connected it to a backend database.');
  const [roleTarget, setRoleTarget] = useState('Full-Stack Engineer');
  const [style, setStyle] = useState<'achievement-focused' | 'technical' | 'concise' | 'entry-level'>('achievement-focused');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [customMetricInput, setCustomMetricInput] = useState('');
  const [savedBullets, setSavedBullets] = useState<SavedBullet[]>([]);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Voice-to-Resume state
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const recognitionRef = useRef<any>(null);

  // Full resume state
  const [fullResumeText, setFullResumeText] = useState(
    `# Alex Vance
alex.vance@example.com • github.com/alexvance • linkedin.com/in/alexvance

## PROFESSIONAL SUMMARY
Passionate Full-Stack Engineer with 3+ years of experience designing and shipping scalable web applications and REST APIs with React, TypeScript, Python, and PostgreSQL.

## CORE SKILLS
- Languages: Python, JavaScript, TypeScript, SQL, HTML/CSS
- Frameworks: React, FastAPI, Node.js, Express
- Tools & Cloud: Docker, Git, AWS (EC2/S3), PostgreSQL, Redis

## EXPERIENCE
### Full-Stack Developer | Tech Solutions Inc. | 2022 - Present
- Architected responsive front-end applications in React and TypeScript, boosting mobile engagement by 28%.
- Built high-throughput RESTful endpoints using FastAPI and PostgreSQL with automated unit test suites.
- Reduced database query latency by 40% through index optimization and Redis caching layer.

### Software Engineer Intern | WebWorks Labs | 2021 - 2022
- Collaborated on microservice migration containerized with Docker.
- Implemented automated CI/CD pipeline using GitHub Actions, cutting release deployment time in half.

## EDUCATION
B.S. in Computer Science | State University | Graduated 2021
`
  );

  // Version management state
  const [versions, setVersions] = useState<VersionItem[]>([]);
  const [versionTitle, setVersionTitle] = useState('Full-Stack Engineer - Modern');
  const [changeNotes, setChangeNotes] = useState('Optimized experience bullets with quantifiable metrics');
  const [compareV1, setCompareV1] = useState<number | null>(null);
  const [compareV2, setCompareV2] = useState<number | null>(null);
  const [savingVersion, setSavingVersion] = useState(false);

  useEffect(() => {
    // Check speech recognition support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setBulletText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setVoiceSupported(false);
    }

    fetchVersions();
  }, []);

  const fetchVersions = async () => {
    try {
      const res = await apiClient.get('/versions');
      if (Array.isArray(res.data)) {
        setVersions(res.data);
        if (res.data.length >= 2) {
          setCompareV1(res.data[0].id);
          setCompareV2(res.data[1].id);
        }
      }
    } catch (e) {
      console.warn('Could not load versions:', e);
    }
  };

  const toggleVoiceRecording = () => {
    if (!voiceSupported) {
      const manual = prompt('Speech recognition is not supported in this browser. Please type or paste your spoken experience here:');
      if (manual) setBulletText((prev) => (prev ? `${prev} ${manual}` : manual));
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (err) {
        console.error('Failed to start speech recognition:', err);
        setIsListening(false);
      }
    }
  };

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
    let text = result.rewritten || '';
    if (customMetricInput.trim()) {
      text = text.replace(/\[\d+%?|\d+x\]/g, customMetricInput.trim());
    }
    return text;
  };

  const handleAcceptBullet = () => {
    if (!result) return;
    const finalBullet = currentFinalBullet();
    const newBullet: SavedBullet = {
      id: Date.now().toString(),
      original: result.original,
      rewritten: finalBullet,
      style: result.style_applied || style,
      customMetric: customMetricInput
    };
    setSavedBullets([newBullet, ...savedBullets]);

    // Also append as bullet point to Full Resume text under Experience
    setFullResumeText((prev) => `${prev.trim()}\n- ${finalBullet}`);
    setResult(null);
    setBulletText('');
  };

  const handleSaveVersion = async () => {
    if (!versionTitle.trim() || !fullResumeText.trim()) return;
    setSavingVersion(true);
    try {
      const res = await apiClient.post('/versions', {
        title: versionTitle,
        target_role: roleTarget,
        style: style,
        content: fullResumeText,
        change_notes: changeNotes
      });
      setVersions([res.data, ...versions]);
      alert(`Resume version "${versionTitle}" saved successfully!`);
    } catch (err: any) {
      alert(`Failed to save version: ${err.message}`);
    } finally {
      setSavingVersion(false);
    }
  };

  const handleDeleteVersion = async (id: number) => {
    if (!window.confirm('Delete this version?')) return;
    try {
      await apiClient.delete(`/versions/${id}`);
      setVersions(versions.filter((v) => v.id !== id));
    } catch (err: any) {
      alert(`Failed to delete: ${err.message}`);
    }
  };

  const handleDuplicateVersion = async (id: number) => {
    try {
      const res = await apiClient.post(`/versions/${id}/duplicate`);
      setVersions([res.data, ...versions]);
    } catch (err: any) {
      alert(`Failed to clone: ${err.message}`);
    }
  };

  const handleRestoreVersion = (ver: VersionItem) => {
    if (window.confirm(`Load content from "${ver.title}" into the live editor?`)) {
      setFullResumeText(ver.content);
      setRoleTarget(ver.target_role || 'Full-Stack Engineer');
      setActiveTab('full_resume');
    }
  };

  const handleExport = (format: 'markdown' | 'txt') => {
    const blob = new Blob([fullResumeText], {
      type: format === 'markdown' ? 'text/markdown' : 'text/plain'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `careerpath-ai-resume.${format === 'markdown' ? 'md' : 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const v1Obj = versions.find((v) => v.id === compareV1);
  const v2Obj = versions.find((v) => v.id === compareV2);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '36px 24px 80px' }}>
        {/* Header Breadcrumb */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'var(--primary-glow)', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '12px' }}>
            <Edit3 size={14} />
            <span>AI Resume Engineering Hub</span>
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 10px 0' }}>
            Resume Content Improver &amp; Versioning
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', maxWidth: '780px', lineHeight: 1.6, margin: 0 }}>
            Transform passive duty statements into high-signal engineering achievements following the Google X-Y-Z formula. Use Voice-to-Resume, manage job-tailored versions, and compare revisions side-by-side.
          </p>
        </div>

        {/* Tab Controls */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '32px' }}>
          <button
            onClick={() => setActiveTab('bullets')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'bullets' ? '2.5px solid var(--primary)' : '2.5px solid transparent',
              color: activeTab === 'bullets' ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: activeTab === 'bullets' ? 700 : 500,
              fontSize: '0.95rem',
              cursor: 'pointer'
            }}
          >
            <Sparkles size={16} /> Bullet Optimizer &amp; Voice-to-Resume
          </button>
          <button
            onClick={() => setActiveTab('full_resume')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'full_resume' ? '2.5px solid var(--primary)' : '2.5px solid transparent',
              color: activeTab === 'full_resume' ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: activeTab === 'full_resume' ? 700 : 500,
              fontSize: '0.95rem',
              cursor: 'pointer'
            }}
          >
            <FileText size={16} /> Full Resume Editor &amp; Export
          </button>
          <button
            onClick={() => setActiveTab('versions')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'versions' ? '2.5px solid var(--primary)' : '2.5px solid transparent',
              color: activeTab === 'versions' ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: activeTab === 'versions' ? 700 : 500,
              fontSize: '0.95rem',
              cursor: 'pointer'
            }}
          >
            <GitCompare size={16} /> Version Manager &amp; Compare ({versions.length})
          </button>
        </div>

        {/* ── TAB 1: BULLET OPTIMIZER & VOICE-TO-RESUME ── */}
        {activeTab === 'bullets' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
            {/* Left Column: Form & Voice input */}
            <div>
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                      TARGET JOB ROLE
                    </label>
                    <select
                      value={roleTarget}
                      onChange={(e) => setRoleTarget(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-main)' }}
                    >
                      <option>Full-Stack Engineer</option>
                      <option>Frontend Developer</option>
                      <option>Backend Systems Engineer</option>
                      <option>AI/ML Engineer</option>
                      <option>Data Analyst</option>
                      <option>Cloud Engineer</option>
                      <option>Cybersecurity Analyst</option>
                      <option>UI/UX Designer</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                      OPTIMIZATION STYLE
                    </label>
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value as any)}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-main)' }}
                    >
                      <option value="achievement-focused">Achievement-Oriented (X-Y-Z)</option>
                      <option value="technical">Technical Depth &amp; Stack</option>
                      <option value="concise">Professional &amp; Concise</option>
                      <option value="entry-level">Entry-Level &amp; Foundations</option>
                    </select>
                  </div>
                </div>

                {/* Input Textarea with Voice-to-Resume Mic */}
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      DRAFT BULLET OR SPEAK WORK EXPERIENCE
                    </label>
                    <button
                      type="button"
                      onClick={toggleVoiceRecording}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        borderRadius: '100px',
                        border: '1px solid var(--border-color)',
                        background: isListening ? 'var(--danger-subtle)' : 'var(--input-bg)',
                        color: isListening ? 'var(--danger)' : 'var(--text-main)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                      title="Click to speak your project or duty description"
                    >
                      {isListening ? <MicOff size={14} className="spinning" /> : <Mic size={14} />}
                      <span>{isListening ? 'Listening (Click to stop)...' : 'Voice-to-Resume'}</span>
                    </button>
                  </div>

                  <textarea
                    rows={4}
                    value={bulletText}
                    onChange={(e) => setBulletText(e.target.value)}
                    placeholder="e.g. Worked on the API endpoints and helped with database migrations."
                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-main)', fontSize: '0.92rem', lineHeight: 1.5 }}
                  />
                </div>

                {errorMsg && (
                  <div style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '14px' }}>
                    {errorMsg}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Facts strictly preserved • Zero hallucinations
                  </span>
                  <button className="btn-primary" disabled={loading || !bulletText.trim()} onClick={handleRewrite}>
                    <Sparkles size={16} /> {loading ? 'Optimizing...' : 'Improve Bullet'}
                  </button>
                </div>
              </div>

              {/* Saved Bullets List */}
              {savedBullets.length > 0 && (
                <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '20px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 14px 0' }}>
                    Accepted Bullets ({savedBullets.length})
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {savedBullets.map((b) => (
                      <div key={b.id} style={{ background: 'var(--input-bg)', padding: '12px', borderRadius: '8px', fontSize: '0.85rem' }}>
                        <p style={{ margin: '0 0 4px 0', fontWeight: 600 }}>• {b.rewritten}</p>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Style: {b.style}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: AI Suggestion & Accept / Reject Card */}
            <div>
              {result ? (
                <div style={{ background: 'var(--card-bg)', border: '1px solid var(--primary)', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
                      OPTIMIZED ENGINEERING BULLET
                    </span>
                    <span style={{ fontSize: '0.72rem', background: 'var(--primary-glow)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '4px' }}>
                      {result.source || 'rule-based'}
                    </span>
                  </div>

                  {/* Original vs Rewritten Stack */}
                  <div style={{ marginBottom: '18px' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>ORIGINAL DRAFT</div>
                    <div style={{ background: 'var(--input-bg)', padding: '10px 14px', borderRadius: '8px', fontSize: '0.88rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                      {result.original}
                    </div>
                  </div>

                  <div style={{ marginBottom: '18px' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '4px' }}>IMPROVED STATEMENT</div>
                    <div style={{ background: 'var(--primary-subtle)', border: '1px solid var(--primary)', padding: '12px 14px', borderRadius: '8px', fontSize: '0.94rem', fontWeight: 600, color: 'var(--text-main)', lineHeight: 1.5 }}>
                      {currentFinalBullet()}
                    </div>
                  </div>

                  {/* Why this change was made */}
                  <div style={{ background: 'var(--input-bg)', padding: '12px 14px', borderRadius: '8px', marginBottom: '18px' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px' }}>EXPLANATION OF REWRITE</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {result.rationale || 'Enhanced active voice verbs and restructured around business deliverables.'}
                    </p>
                  </div>

                  {/* Metric Clarification Question */}
                  {result.metric_question && (
                    <div style={{ background: 'var(--input-bg)', borderLeft: '3px solid var(--primary)', padding: '12px 14px', borderRadius: '4px', marginBottom: '20px' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '4px' }}>HONESTY VERIFICATION PROMPT</div>
                      <p style={{ margin: '0 0 8px 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {result.metric_question}
                      </p>
                      <input
                        type="text"
                        placeholder="e.g. 35%, 10,000 users, 2 weeks"
                        value={customMetricInput}
                        onChange={(e) => setCustomMetricInput(e.target.value)}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '0.85rem' }}
                      />
                    </div>
                  )}

                  {/* Action Buttons: Accept / Reject / Copy */}
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button className="btn-primary" style={{ flex: 1 }} onClick={handleAcceptBullet}>
                      <CheckCircle2 size={16} /> Accept &amp; Add to Resume
                    </button>
                    <button className="btn-secondary" onClick={() => setResult(null)}>
                      <XCircle size={16} /> Reject
                    </button>
                    <button
                      className="btn-secondary"
                      onClick={() => {
                        navigator.clipboard.writeText(currentFinalBullet());
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ background: 'var(--card-bg)', border: '1px dashed var(--border-color)', borderRadius: '16px', padding: '40px 24px', textAlign: 'center' }}>
                  <Sparkles size={36} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '0 0 8px 0' }}>Real-Time Bullet Transformer</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '380px', margin: '0 auto', lineHeight: 1.5 }}>
                    Enter any rough draft bullet on the left or tap the microphone to speak your experience. The optimizer will format it according to technical hiring guidelines without inventing metrics.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TAB 2: FULL RESUME EDITOR & EXPORT ── */}
        {activeTab === 'full_resume' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800 }}>Full Resume Document Editor</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Live Markdown editor • Save versions to database or export directly
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn-secondary" onClick={() => handleExport('txt')}>
                  <Download size={14} /> Export .TXT
                </button>
                <button className="btn-secondary" onClick={() => handleExport('markdown')}>
                  <Download size={14} /> Export .MD
                </button>
                <button className="btn-primary" onClick={handleSaveVersion} disabled={savingVersion}>
                  <Check size={14} /> {savingVersion ? 'Saving...' : 'Save As Version'}
                </button>
              </div>
            </div>

            {/* Version Metadata Inputs */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '16px', marginBottom: '20px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  VERSION TITLE
                </label>
                <input
                  type="text"
                  value={versionTitle}
                  onChange={(e) => setVersionTitle(e.target.value)}
                  placeholder="e.g. Senior Full-Stack Engineer - Targeted"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-main)', fontSize: '0.86rem' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                  CHANGE LOG / NOTES
                </label>
                <input
                  type="text"
                  value={changeNotes}
                  onChange={(e) => setChangeNotes(e.target.value)}
                  placeholder="e.g. Added Redis caching metrics and Docker containerization bullets"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-main)', fontSize: '0.86rem' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
              {/* Left: Raw Text Editor */}
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  DOCUMENT SOURCE (MARKDOWN)
                </label>
                <textarea
                  rows={22}
                  value={fullResumeText}
                  onChange={(e) => setFullResumeText(e.target.value)}
                  style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--input-bg)', color: 'var(--text-main)', fontFamily: 'monospace', fontSize: '0.88rem', lineHeight: 1.6 }}
                />
              </div>

              {/* Right: Clean Formatted Preview */}
              <div>
                <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  FORMATTED RECRUITER PREVIEW
                </label>
                <div
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '24px',
                    minHeight: '480px',
                    overflowY: 'auto',
                    fontSize: '0.9rem',
                    lineHeight: 1.6
                  }}
                >
                  <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', margin: 0 }}>
                    {fullResumeText}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 3: VERSION MANAGER & COMPARISON ── */}
        {activeTab === 'versions' && (
          <div>
            {/* Version Comparison Selector */}
            {versions.length >= 2 && (
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '24px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <GitCompare size={18} style={{ color: 'var(--primary)' }} />
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800 }}>Side-by-Side Version Comparison</h3>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                      BASE VERSION
                    </label>
                    <select
                      value={compareV1 || ''}
                      onChange={(e) => setCompareV1(Number(e.target.value))}
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', background: 'var(--input-bg)', border: '1px solid var(--border-color)', color: 'var(--text-main)' }}
                    >
                      {versions.map((v) => (
                        <option key={v.id} value={v.id}>
                          #{v.id}: {v.title} ({v.target_role || 'General'})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                      COMPARISON VERSION
                    </label>
                    <select
                      value={compareV2 || ''}
                      onChange={(e) => setCompareV2(Number(e.target.value))}
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', background: 'var(--input-bg)', border: '1px solid var(--border-color)', color: 'var(--text-main)' }}
                    >
                      {versions.map((v) => (
                        <option key={v.id} value={v.id}>
                          #{v.id}: {v.title} ({v.target_role || 'General'})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Diff Viewer Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div style={{ background: 'var(--input-bg)', padding: '16px', borderRadius: '8px', fontSize: '0.84rem', maxHeight: '300px', overflowY: 'auto' }}>
                    <div style={{ fontWeight: 700, marginBottom: '6px' }}>{v1Obj?.title || 'Version 1'}</div>
                    <pre style={{ whiteSpace: 'pre-wrap', margin: 0, fontFamily: 'inherit' }}>{v1Obj?.content || 'No content'}</pre>
                  </div>
                  <div style={{ background: 'var(--input-bg)', padding: '16px', borderRadius: '8px', fontSize: '0.84rem', maxHeight: '300px', overflowY: 'auto', borderLeft: '2px solid var(--primary)' }}>
                    <div style={{ fontWeight: 700, marginBottom: '6px', color: 'var(--primary)' }}>{v2Obj?.title || 'Version 2'}</div>
                    <pre style={{ whiteSpace: 'pre-wrap', margin: 0, fontFamily: 'inherit' }}>{v2Obj?.content || 'No content'}</pre>
                  </div>
                </div>
              </div>
            )}

            {/* Versions List */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800 }}>All Stored Resume Versions ({versions.length})</h3>
            </div>

            {versions.length === 0 ? (
              <div style={{ background: 'var(--card-bg)', border: '1px dashed var(--border-color)', borderRadius: '12px', padding: '40px', textAlign: 'center' }}>
                <FileText size={32} style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
                <p style={{ color: 'var(--text-muted)' }}>No versions saved yet. Use the Full Resume Editor tab to save your first version.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                {versions.map((ver) => (
                  <div
                    key={ver.id}
                    style={{
                      background: 'var(--card-bg)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      padding: '20px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                      <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>{ver.title}</h4>
                      <span style={{ fontSize: '0.72rem', background: 'var(--primary-glow)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '4px' }}>
                        {ver.style}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                      Target: <strong>{ver.target_role || 'Full-Stack'}</strong> • {new Date(ver.created_at).toLocaleDateString()}
                    </div>

                    {ver.change_notes && (
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontStyle: 'italic', margin: '0 0 14px 0' }}>
                        "{ver.change_notes}"
                      </p>
                    )}

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button className="btn-secondary" style={{ fontSize: '0.78rem', padding: '4px 10px' }} onClick={() => handleRestoreVersion(ver)}>
                        Load into Editor
                      </button>
                      <button className="btn-secondary" style={{ fontSize: '0.78rem', padding: '4px 10px' }} onClick={() => handleDuplicateVersion(ver.id)}>
                        Clone
                      </button>
                      <button
                        className="btn-secondary"
                        style={{ fontSize: '0.78rem', padding: '4px 10px', color: 'var(--danger)', borderColor: 'var(--danger-border)' }}
                        onClick={() => handleDeleteVersion(ver.id)}
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default EditorPage;
