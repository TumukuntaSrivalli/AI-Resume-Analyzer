import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Target,
  Compass,
  Clock,
  Sparkles,
  ArrowRight,
  Upload,
  MessageSquare,
  Edit3,
  Award,
  Layers,
  RotateCcw,
  Zap
} from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';
import 'react-circular-progressbar/dist/styles.css';

export const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'resumes' | 'careers' | 'skills' | 'roadmap' | 'interviews' | 'history'>('overview');
  const [analyses, setAnalyses] = useState<any[]>([]);
  const [progress, setProgress] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [versions, setVersions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { user } = useAuth();
  const isDark = theme === 'dark';

  const displayName = user?.full_name || profile?.full_name || 'Career Explorer';
  const targetGoal = user?.onboarding_data?.target_role || profile?.career_goal || 'Full-Stack Engineer';

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [analysesRes, progressRes, profileRes, versionsRes] = await Promise.allSettled([
        apiClient.get('/analyses'),
        apiClient.get('/learning/progress'),
        apiClient.get('/profile'),
        apiClient.get('/versions')
      ]);

      if (analysesRes.status === 'fulfilled' && Array.isArray(analysesRes.value.data)) {
        setAnalyses(analysesRes.value.data);
      }
      if (progressRes.status === 'fulfilled' && Array.isArray(progressRes.value.data)) {
        setProgress(progressRes.value.data);
      }
      if (profileRes.status === 'fulfilled') {
        setProfile(profileRes.value.data);
      }
      if (versionsRes.status === 'fulfilled' && Array.isArray(versionsRes.value.data)) {
        setVersions(versionsRes.value.data);
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const latestAnalysis = analyses.length > 0 ? analyses[0] : null;
  const completedSkills = progress.filter((p) => p.status === 'Completed').length;
  const inProgressSkills = progress.filter((p) => p.status === 'In progress').length;
  const totalSkillsTracked = progress.length;
  const skillCompletionPercentage = totalSkillsTracked > 0 ? Math.round((completedSkills / totalSkillsTracked) * 100) : 0;

  const isEmptyUser = analyses.length === 0 && versions.length === 0;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '36px 24px 80px' }}>
        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', marginBottom: '28px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', background: 'var(--primary-glow)', padding: '4px 12px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 600, marginBottom: '8px' }}>
              <LayoutDashboard size={14} /> Career Operating System
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
                Welcome, {displayName}
              </h1>
              {user?.is_pro ? (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    background: 'var(--lime)',
                    color: '#0d1117',
                    padding: '3px 10px',
                    borderRadius: '100px',
                    letterSpacing: '0.04em'
                  }}
                >
                  <Zap size={13} />
                  <span>PRO MEMBER</span>
                </span>
              ) : (
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-muted)',
                    padding: '3px 10px',
                    borderRadius: '100px'
                  }}
                >
                  Free Starter
                </span>
              )}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', margin: 0, maxWidth: '640px' }}>
              {isEmptyUser
                ? 'Your intelligent workspace for resume auditing, skill gap benchmarking, and career roadmap mastery.'
                : `Targeting: ${targetGoal} • ${analyses.length} analysis reports recorded.`}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn-secondary" onClick={() => navigate('/history')}>
              <Clock size={16} /> Past Analyses
            </button>
            <button className="btn-primary" onClick={() => navigate('/analyze')}>
              <Sparkles size={16} /> Analyze Resume
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '32px', overflowX: 'auto', paddingBottom: '4px' }}>
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'resumes', label: 'My Resumes & Versions', icon: FileText },
            { id: 'careers', label: 'Career Paths', icon: Compass },
            { id: 'skills', label: 'Skill Progress', icon: Target },
            { id: 'roadmap', label: 'Learning Roadmap', icon: Layers },
            { id: 'interviews', label: 'Interview Arena', icon: MessageSquare }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 18px',
                  background: 'none',
                  border: 'none',
                  borderBottom: active ? '2.5px solid var(--primary)' : '2.5px solid transparent',
                  color: active ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: active ? 700 : 500,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s'
                }}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <RotateCcw className="spinning" size={24} style={{ marginBottom: '12px' }} />
            <p>Syncing career records and database telemetry...</p>
          </div>
        )}

        {/* ── TAB 1: OVERVIEW ── */}
        {!loading && activeTab === 'overview' && (
          <div>
            {isEmptyUser ? (
              /* Clean Empty State for New Users */
              <div
                style={{
                  background: 'var(--card-bg)',
                  border: '1px dashed var(--border-color)',
                  borderRadius: '16px',
                  padding: '48px 32px',
                  textAlign: 'center',
                  maxWidth: '780px',
                  margin: '0 auto 40px'
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    background: 'var(--primary-glow)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px'
                  }}
                >
                  <FileText size={32} />
                </div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 10px 0' }}>
                  Your Career Dashboard is Ready
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '560px', margin: '0 auto 28px' }}>
                  CareerPath AI relies on factual evidence rather than black-box guesses. Upload your resume or explore with a sample demonstration to unlock skill coverage diagnostics, project recommendations, and roadmap milestones.
                </p>
                <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button className="btn-primary" onClick={() => navigate('/analyze')} style={{ padding: '12px 24px' }}>
                    <Upload size={16} /> Upload First Resume
                  </button>
                  <button className="btn-secondary" onClick={() => navigate('/careers')} style={{ padding: '12px 20px' }}>
                    <Compass size={16} /> Browse 9 Career Paths
                  </button>
                </div>
              </div>
            ) : (
              /* Populated Overview Grid */
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                {/* Latest Match Card */}
                {latestAnalysis && (
                  <div
                    style={{
                      background: 'var(--card-bg)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '16px',
                      padding: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
                          LATEST EVALUATION
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {latestAnalysis.created_at ? new Date(latestAnalysis.created_at).toLocaleDateString() : 'Recent'}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px 0' }}>
                        {latestAnalysis.job_title || 'Target Role'}
                      </h3>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 20px 0' }}>
                        Explainable 6-criteria rubric match score calculated against verified technical competencies.
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                      <div style={{ width: 84, height: 84, flexShrink: 0 }}>
                        <CircularProgressbar
                          value={latestAnalysis.explainable_match_estimate}
                          text={`${latestAnalysis.explainable_match_estimate}%`}
                          styles={buildStyles({
                            pathColor: 'var(--primary)',
                            textColor: isDark ? '#E7EEE8' : '#1D2824',
                            trailColor: isDark ? 'rgba(215, 250, 117, 0.08)' : '#E8ECE7',
                            textSize: '24px'
                          })}
                        />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600 }}>
                          Mode: <span style={{ textTransform: 'capitalize', color: 'var(--primary)' }}>{latestAnalysis.mode}</span>
                        </div>
                        <button
                          className="btn-secondary"
                          style={{ marginTop: '10px', fontSize: '0.8rem', padding: '6px 14px' }}
                          onClick={() => navigate('/history')}
                        >
                          View Full Report <ArrowRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Skill Mastery Card */}
                <div
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
                      SKILL PROGRESS
                    </span>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '6px 0 12px 0' }}>
                      {completedSkills} of {totalSkillsTracked} Milestones Mastered
                    </h3>
                    <div style={{ width: '100%', height: '8px', background: 'var(--input-bg)', borderRadius: '4px', overflow: 'hidden', marginBottom: '14px' }}>
                      <div style={{ width: `${skillCompletionPercentage}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <span>In progress: {inProgressSkills}</span>
                      <span>Completion: {skillCompletionPercentage}%</span>
                    </div>
                  </div>

                  <button
                    className="btn-secondary"
                    style={{ alignSelf: 'flex-start', marginTop: '16px', fontSize: '0.8rem', padding: '6px 14px' }}
                    onClick={() => setActiveTab('skills')}
                  >
                    Manage Skills <ArrowRight size={12} />
                  </button>
                </div>

                {/* Saved Resume Versions Card */}
                <div
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
                      RESUME VERSIONS
                    </span>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '6px 0 6px 0' }}>
                      {versions.length} Saved {versions.length === 1 ? 'Version' : 'Versions'}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>
                      Maintain tailored versions of your resume for different job titles, styles, and seniority levels.
                    </p>
                  </div>

                  <button
                    className="btn-secondary"
                    style={{ alignSelf: 'flex-start', fontSize: '0.8rem', padding: '6px 14px' }}
                    onClick={() => navigate('/editor')}
                  >
                    Open Resume Editor <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            )}

            {/* Quick Feature Launchpad */}
            <div style={{ marginTop: '24px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '18px' }}>
                Platform Quick Actions
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                <div
                  onClick={() => navigate('/analyze')}
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '20px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, border-color 0.2s'
                  }}
                  className="hover-card"
                >
                  <Upload size={22} style={{ color: 'var(--primary)', marginBottom: '10px' }} />
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', fontWeight: 700 }}>Analyze Resume</h4>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Upload PDF/DOCX and receive explainable rubric findings.
                  </p>
                </div>

                <div
                  onClick={() => navigate('/editor')}
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '20px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, border-color 0.2s'
                  }}
                  className="hover-card"
                >
                  <Edit3 size={22} style={{ color: 'var(--primary)', marginBottom: '10px' }} />
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', fontWeight: 700 }}>AI Resume Editor</h4>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Refine bullets with Voice-to-Resume & 4 professional styles.
                  </p>
                </div>

                <div
                  onClick={() => navigate('/interview')}
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '20px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, border-color 0.2s'
                  }}
                  className="hover-card"
                >
                  <MessageSquare size={22} style={{ color: 'var(--primary)', marginBottom: '10px' }} />
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', fontWeight: 700 }}>Interview Arena</h4>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Practice role-specific STAR questions with real-time feedback.
                  </p>
                </div>

                <div
                  onClick={() => navigate('/portfolio')}
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '20px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, border-color 0.2s'
                  }}
                  className="hover-card"
                >
                  <Award size={22} style={{ color: 'var(--primary)', marginBottom: '10px' }} />
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', fontWeight: 700 }}>Proof-of-Skills</h4>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Attach verifiable GitHub repositories and live demonstration URLs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: MY RESUMES & VERSIONS ── */}
        {!loading && activeTab === 'resumes' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 6px 0' }}>Resume Versions</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                  Manage multiple resume iterations tailored for different target roles.
                </p>
              </div>
              <button className="btn-primary" onClick={() => navigate('/editor')}>
                <Edit3 size={16} /> Create New Version in Editor
              </button>
            </div>

            {versions.length === 0 ? (
              <div style={{ background: 'var(--card-bg)', border: '1px dashed var(--border-color)', borderRadius: '12px', padding: '40px', textAlign: 'center' }}>
                <FileText size={36} style={{ color: 'var(--text-muted)', marginBottom: '12px' }} />
                <h3>No Saved Versions Yet</h3>
                <p style={{ color: 'var(--text-muted)', maxWidth: '420px', margin: '0 auto 20px' }}>
                  Use the AI Resume Editor to craft tailored versions for Full-Stack, Backend, or Cloud roles.
                </p>
                <button className="btn-primary" onClick={() => navigate('/editor')}>
                  Open Resume Editor
                </button>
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>{ver.title}</h4>
                      <span style={{ fontSize: '0.72rem', background: 'var(--primary-glow)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                        {ver.style}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                      Role: <strong>{ver.target_role || 'General'}</strong> • {new Date(ver.created_at).toLocaleDateString()}
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5, background: 'var(--input-bg)', padding: '10px 12px', borderRadius: '8px', maxHeight: '100px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {ver.content}
                    </p>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                      <button className="btn-secondary" style={{ fontSize: '0.78rem', padding: '5px 12px' }} onClick={() => navigate('/editor')}>
                        Edit / Compare
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 3: CAREER PATHS ── */}
        {!loading && activeTab === 'careers' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 6px 0' }}>Explore 9 Curated Career Paths</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                  Beginner to advanced roadmaps, projects, and interview questions.
                </p>
              </div>
              <button className="btn-secondary" onClick={() => navigate('/careers')}>
                View Full Paths Directory
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {[
                { id: 'ai-ml', title: 'AI/ML Engineer', level: 'Mid to Senior', skills: 'Python, PyTorch, Scikit-Learn, FastAPI' },
                { id: 'full-stack', title: 'Full-Stack Developer', level: 'Mid-Level', skills: 'React, TypeScript, Node.js, PostgreSQL' },
                { id: 'data-analyst', title: 'Data Analyst', level: 'Entry to Mid', skills: 'SQL, Python, Tableau, Excel' },
                { id: 'cloud', title: 'Cloud Engineer', level: 'Mid to Senior', skills: 'AWS, Docker, Kubernetes, Terraform' },
                { id: 'cybersecurity', title: 'Cybersecurity Analyst', level: 'Entry to Mid', skills: 'Network Security, SIEM, Wireshark' },
                { id: 'ui-ux', title: 'UI/UX Designer', level: 'Entry to Mid', skills: 'Figma, Wireframing, User Research, WCAG' }
              ].map((c) => (
                <div
                  key={c.id}
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                      {c.level}
                    </span>
                    <h4 style={{ margin: '4px 0 8px 0', fontSize: '1.15rem', fontWeight: 800 }}>{c.title}</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>
                      Core Stack: {c.skills}
                    </p>
                  </div>
                  <button className="btn-secondary" style={{ fontSize: '0.8rem', padding: '6px 14px' }} onClick={() => navigate(`/careers/${c.id}`)}>
                    View Path Details <ArrowRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 4: SKILL PROGRESS ── */}
        {!loading && activeTab === 'skills' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 6px 0' }}>My Skill Development Progress</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                  Track competencies and attach verified proof URLs for reviewers.
                </p>
              </div>
              <button className="btn-primary" onClick={() => navigate('/skills')}>
                Open Full Skill Gap Matrix
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {progress.map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '18px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '1.05rem', fontWeight: 700 }}>{item.skill_name}</h4>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Track: {item.career_id || 'Core Competency'}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '100px',
                      background:
                        item.status === 'Completed'
                          ? 'var(--success-subtle)'
                          : item.status === 'In progress'
                          ? 'var(--primary-glow)'
                          : 'var(--input-bg)',
                      color:
                        item.status === 'Completed'
                          ? 'var(--success)'
                          : item.status === 'In progress'
                          ? 'var(--primary)'
                          : 'var(--text-muted)'
                    }}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 5: ROADMAP ── */}
        {!loading && activeTab === 'roadmap' && (
          <div style={{ textAlign: 'center', padding: '40px 20px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
            <Layers size={40} style={{ color: 'var(--primary)', marginBottom: '14px' }} />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 10px 0' }}>7-Phase Guided Career Roadmap</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '540px', margin: '0 auto 24px', lineHeight: 1.6 }}>
              Programming → DSA → Role Skills → Projects → Portfolio → Interview → Resume.
              Explore step-by-step milestones, public tutorials, and capstone project instructions.
            </p>
            <button className="btn-primary" onClick={() => navigate('/roadmap')}>
              Explore 7-Phase Roadmap <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* ── TAB 6: INTERVIEW ── */}
        {!loading && activeTab === 'interviews' && (
          <div style={{ textAlign: 'center', padding: '40px 20px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
            <MessageSquare size={40} style={{ color: 'var(--primary)', marginBottom: '14px' }} />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 10px 0' }}>Technical & STAR Mock Arena</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '540px', margin: '0 auto 24px', lineHeight: 1.6 }}>
              Generate technical depth, system architecture, and behavioral STAR questions. Receive immediate automated evaluations across clarity, specificity, and evidence.
            </p>
            <button className="btn-primary" onClick={() => navigate('/interview')}>
              Launch Interview Practice <ArrowRight size={16} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
