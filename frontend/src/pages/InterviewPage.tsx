import React, { useState, useRef, useEffect } from 'react';
import { 
  Terminal, Sparkles, Send, CheckCircle2, AlertCircle, 
  ChevronRight, RotateCcw, Lightbulb, ChevronDown, Check
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';

interface Question {
  id: number;
  category: string;
  question: string;
  star_hint: string;
}

interface EvaluationResult {
  clarity_score: number;
  specificity_score: number;
  evidence_score: number;
  feedback: string;
  suggested_improvement: string;
}

interface CustomSelectProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (val: string) => void;
}

const CustomSelect: React.FC<CustomSelectProps> = ({ label, value, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedOption = options.find((o) => o.value === value) || options[0];

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.04em', color: 'var(--text-muted)', marginBottom: '8px' }}>
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderRadius: '10px',
          border: open ? '1px solid var(--primary)' : '1px solid var(--border-color)',
          background: 'var(--bg-surface)',
          color: 'var(--text-primary)',
          fontSize: '0.95rem',
          fontWeight: 600,
          cursor: 'pointer',
          outline: 'none',
          boxShadow: open ? '0 0 0 3px var(--lime-subtle)' : 'none',
          transition: 'all 0.18s ease'
        }}
      >
        <span>{selectedOption?.label || value}</span>
        <ChevronDown
          size={16}
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
            color: 'var(--text-muted)'
          }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.25)',
            padding: '6px',
            zIndex: 60,
            maxHeight: '260px',
            overflowY: 'auto'
          }}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: isSelected ? 'var(--sidebar-active-bg)' : 'transparent',
                  color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  fontWeight: isSelected ? 600 : 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'background 0.15s ease'
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.background = 'var(--lime-subtle)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }
                }}
              >
                <span>{opt.label}</span>
                {isSelected && <Check size={16} color="var(--primary)" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const InterviewPage = () => {
  const [role, setRole] = useState('Full-Stack Engineer');
  const [level, setLevel] = useState('Mid-Level');
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [showStarGuide, setShowStarGuide] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const roles = [
    'Full-Stack Engineer',
    'AI & Machine Learning Engineer',
    'Backend Systems Engineer',
    'Frontend Engineer',
    'Cloud & DevOps Engineer',
    'Data Analyst',
    'Cyber Security Analyst'
  ];

  const roleOptions = roles.map((r) => ({ value: r, label: r }));
  const levelOptions = [
    { value: 'Entry-Level', label: 'Entry-Level / Junior' },
    { value: 'Mid-Level', label: 'Mid-Level Engineer' },
    { value: 'Senior', label: 'Senior / Tech Lead' }
  ];

  const handleGenerateQuestions = async () => {
    setGenerating(true);
    setErrorMsg('');
    setEvaluation(null);
    setAnswerText('');
    try {
      const res = await apiClient.post('/interviews/generate', {
        role,
        experience_level: level
      });
      setSessionId(res.data.session_id);
      setQuestions(res.data.questions);
      if (res.data.questions.length > 0) {
        setActiveQuestion(res.data.questions[0]);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to generate questions. Please ensure the backend is running and retry.');
    } finally {
      setGenerating(false);
    }
  };

  const handleEvaluate = async () => {
    if (!activeQuestion || !answerText.trim()) return;
    setEvaluating(true);
    setErrorMsg('');
    try {
      const res = await apiClient.post('/interviews/evaluate', {
        session_id: sessionId || 1,
        question: activeQuestion.question,
        answer: answerText
      });
      setEvaluation(res.data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to evaluate answer. Please try again.');
    } finally {
      setEvaluating(false);
    }
  };

  const wordCount = answerText.trim() ? answerText.trim().split(/\s+/).length : 0;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Header Breadcrumb & Sanskrit Title */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'var(--primary-subtle)', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '16px', border: '1px solid var(--lime-border)' }}>
            <Terminal size={14} />
            <span>Technical &amp; Behavioral Mock Arena</span>
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 12px 0' }}>
            Interview Practice & Answer Evaluation
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '780px', lineHeight: 1.6, margin: 0 }}>
            Rehearse real system design scenarios, coding architectural decisions, and STAR behavioral answers. Get transparent rubric evaluations on clarity, specificity, and quantified metric evidence.
          </p>
        </div>

        {/* Configuration Bar */}
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '32px',
          boxShadow: 'var(--shadow-md)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          alignItems: 'flex-end'
        }}>
          <CustomSelect
            label="TARGET ROLE"
            value={role}
            options={roleOptions}
            onChange={(newRole) => setRole(newRole)}
          />

          <CustomSelect
            label="SENIORITY LEVEL"
            value={level}
            options={levelOptions}
            onChange={(newLevel) => setLevel(newLevel)}
          />

          <div>
            <button
              className="btn-primary"
              onClick={handleGenerateQuestions}
              disabled={generating}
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
              {generating ? 'Generating Scenarios...' : 'Generate Mock Questions'}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div style={{
            background: 'var(--danger-subtle)',
            border: '1px solid var(--danger-border)',
            borderRadius: '12px',
            padding: '14px 18px',
            color: 'var(--danger)',
            marginBottom: '24px',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <AlertCircle size={18} />
              <span>{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={handleGenerateQuestions}
              style={{
                background: 'transparent',
                border: '1px solid var(--danger)',
                color: 'var(--danger)',
                padding: '4px 12px',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
          </div>
        )}

        {questions.length === 0 && !generating && (
          <div style={{
            textAlign: 'center',
            padding: '64px 20px',
            background: 'var(--card-bg)',
            border: '1px dashed var(--border-color)',
            borderRadius: '16px'
          }}>
            <Terminal size={48} style={{ color: 'var(--primary)', marginBottom: '16px', opacity: 0.8 }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 8px 0' }}>No active interview session</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '480px', margin: '0 auto 20px' }}>
              Select your target role and seniority level above, then click &ldquo;Generate Mock Questions&rdquo; to launch realistic practice prompts.
            </p>
          </div>
        )}

        {questions.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 360px) 1fr', gap: '28px', alignItems: 'start' }}>
            {/* Left Column: Questions List */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  Session Questions ({questions.length})
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--primary)' }}>
                  Session #{sessionId}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {questions.map((q) => {
                  const isSelected = activeQuestion?.id === q.id;
                  return (
                    <div
                      key={q.id}
                      onClick={() => {
                        setActiveQuestion(q);
                        setEvaluation(null);
                        setAnswerText('');
                      }}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        background: isSelected ? 'var(--sidebar-active-bg)' : 'var(--card-bg)',
                        border: isSelected ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          background: 'var(--primary-subtle)',
                          color: 'var(--primary)'
                        }}>
                          {q.category}
                        </span>
                        <ChevronRight size={16} style={{ color: isSelected ? 'var(--primary)' : 'var(--text-muted)' }} />
                      </div>
                      <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 600, color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)', lineHeight: 1.5 }}>
                        {q.question}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* STAR Method Toggle */}
              <div style={{
                marginTop: '24px',
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '16px 20px'
              }}>
                <button
                  type="button"
                  onClick={() => setShowStarGuide(!showStarGuide)}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.9rem',
                    fontWeight: 600
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Lightbulb size={16} /> The STAR Interview Method
                  </span>
                  <span>{showStarGuide ? '▲ Hide' : '▼ Show'}</span>
                </button>
                {showStarGuide && (
                  <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    <p style={{ margin: '0 0 6px 0' }}><strong>S — Situation:</strong> Set the context and technical environment.</p>
                    <p style={{ margin: '0 0 6px 0' }}><strong>T — Task:</strong> Define the exact challenge or architectural bottleneck.</p>
                    <p style={{ margin: '0 0 6px 0' }}><strong>A — Action:</strong> Detail your specific contribution and tool choices.</p>
                    <p style={{ margin: 0 }}><strong>R — Result:</strong> Conclude with measurable data (latency, cost, SLA, uptime).</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Rehearsal Workspace & Instant Evaluation */}
            <div>
              {activeQuestion && (
                <div style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  padding: '24px',
                  boxShadow: 'var(--shadow-md)'
                }}>
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary)', fontWeight: 700, marginBottom: '4px' }}>
                      Active Prompt • {activeQuestion.category}
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 10px 0', lineHeight: 1.4 }}>
                      {activeQuestion.question}
                    </h3>
                    <div style={{ 
                      background: 'var(--bg-surface)', 
                      padding: '10px 14px', 
                      borderRadius: '8px', 
                      fontSize: '0.82rem', 
                      color: 'var(--text-muted)',
                      borderLeft: '3px solid var(--primary)'
                    }}>
                      <strong>Rubric Focus:</strong> {activeQuestion.star_hint}
                    </div>
                  </div>

                  {/* Answer Input */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                        YOUR RESPONSE
                      </label>
                      <span style={{ fontSize: '0.8rem', color: wordCount >= 30 ? '#10B981' : 'var(--text-muted)' }}>
                        {wordCount} words {wordCount < 30 ? '(Aim for 40–120 words)' : '✓ Good length'}
                      </span>
                    </div>
                    <textarea
                      rows={7}
                      value={answerText}
                      onChange={(e) => setAnswerText(e.target.value)}
                      placeholder="Type your response here using the STAR framework. Include specific technical actions you took and quantified impact metrics..."
                      style={{
                        width: '100%',
                        padding: '14px',
                        borderRadius: '10px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        fontSize: '0.92rem',
                        lineHeight: 1.6,
                        fontFamily: 'inherit',
                        outline: 'none',
                        resize: 'vertical',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginBottom: '24px' }}>
                    <button
                      className="btn-secondary"
                      onClick={() => setAnswerText('')}
                      disabled={evaluating || !answerText}
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem' }}
                    >
                      <RotateCcw size={14} /> Clear
                    </button>
                    <button
                      className="btn-primary"
                      onClick={handleEvaluate}
                      disabled={evaluating || !answerText.trim()}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}
                    >
                      <Send size={15} />
                      {evaluating ? 'Grading Answer...' : 'Evaluate Answer'}
                    </button>
                  </div>

                  {/* Evaluation Result View */}
                  {evaluation && (
                    <div style={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '14px',
                      padding: '20px',
                      marginTop: '20px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <CheckCircle2 size={18} color="var(--primary)" />
                        <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>Rubric Feedback &amp; Score</h4>
                      </div>

                      {/* Score Metrics */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '20px' }}>
                        <div style={{ background: 'var(--card-bg)', padding: '14px', borderRadius: '10px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Clarity</div>
                          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)', marginTop: '4px' }}>
                            {evaluation.clarity_score}/100
                          </div>
                        </div>
                        <div style={{ background: 'var(--card-bg)', padding: '14px', borderRadius: '10px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Specificity</div>
                          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                            {evaluation.specificity_score}/100
                          </div>
                        </div>
                        <div style={{ background: 'var(--card-bg)', padding: '14px', borderRadius: '10px', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Metric Evidence</div>
                          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#10B981', marginTop: '4px' }}>
                            {evaluation.evidence_score}/100
                          </div>
                        </div>
                      </div>

                      {/* Feedback Comment */}
                      <div style={{ marginBottom: '14px', fontSize: '0.9rem', lineHeight: 1.6 }}>
                        <strong>Feedback:</strong> {evaluation.feedback}
                      </div>

                      {/* Suggested Improvement */}
                      <div style={{ 
                        background: 'var(--primary-subtle)', 
                        padding: '12px 16px', 
                        borderRadius: '10px', 
                        fontSize: '0.88rem', 
                        lineHeight: 1.5,
                        color: 'var(--text-primary)',
                        border: '1px solid var(--lime-border)'
                      }}>
                        <strong>Recommendation:</strong> {evaluation.suggested_improvement}
                      </div>

                      <div style={{ marginTop: '16px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        * Practice feedback is rule-based and designed to reinforce STAR structure and metric quantification. It does not replace an employer evaluation.
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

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
          <strong>Honesty Notice:</strong> All mock interview scenarios are generated for rehearsal purposes. Answers are evaluated against an explainable 3-pillar rubric (Structure & Clarity, Technical Specificity, Measurable Evidence). We do not assign arbitrary pass/fail hiring decisions.
        </div>
      </main>
    </div>
  );
};

export default InterviewPage;
