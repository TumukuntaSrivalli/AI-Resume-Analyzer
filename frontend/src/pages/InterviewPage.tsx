import { useState } from 'react';
import { 
  Terminal, Sparkles, Send, CheckCircle2, AlertCircle, 
  HelpCircle, ChevronRight, RotateCcw, Lightbulb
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
      setErrorMsg(err.message || 'Failed to generate questions. Please retry.');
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
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Header Breadcrumb & Sanskrit Title */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'var(--primary-glow)', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '16px' }}>
            <Terminal size={14} />
            <span>Abhyāsa • अभ्यास — Technical & Behavioral Mock Arena</span>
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
          boxShadow: 'var(--card-shadow)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          alignItems: 'flex-end'
        }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
              TARGET ROLE
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-alt)',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                fontWeight: 600,
                outline: 'none'
              }}
            >
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
              SENIORITY LEVEL
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-alt)',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                fontWeight: 600,
                outline: 'none'
              }}
            >
              <option value="Entry-Level">Entry-Level / Junior</option>
              <option value="Mid-Level">Mid-Level Engineer</option>
              <option value="Senior">Senior / Tech Lead</option>
            </select>
          </div>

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
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '12px',
            padding: '14px 18px',
            color: '#EF4444',
            marginBottom: '24px',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <AlertCircle size={18} />
            <span>{errorMsg}</span>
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
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 8px 0' }}>
              Ready to Practice Your Answers
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto 24px' }}>
              Select your target role and seniority above, then click "Generate Mock Questions" to receive tailored system design and behavioral prompts.
            </p>
            <button className="btn-primary" onClick={handleGenerateQuestions}>
              <Sparkles size={16} /> Generate Questions for {role}
            </button>
          </div>
        )}

        {questions.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '28px' }}>
            {/* Left Column: Question Selector */}
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HelpCircle size={18} style={{ color: 'var(--primary)' }} />
                Mock Questions ({questions.length})
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {questions.map((q) => {
                  const isSelected = activeQuestion?.id === q.id;
                  return (
                    <div
                      key={q.id}
                      onClick={() => {
                        setActiveQuestion(q);
                        setEvaluation(null);
                      }}
                      style={{
                        background: 'var(--card-bg)',
                        border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                        borderRadius: '14px',
                        padding: '18px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: isSelected ? '0 8px 24px rgba(139, 92, 246, 0.12)' : 'var(--card-shadow)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          background: 'var(--primary-glow)',
                          color: 'var(--primary)'
                        }}>
                          {q.category}
                        </span>
                        <ChevronRight size={16} style={{ color: isSelected ? 'var(--primary)' : 'var(--text-muted)' }} />
                      </div>
                      <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 600, color: isSelected ? 'var(--text-main)' : 'var(--text-muted)', lineHeight: 1.5 }}>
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
                  boxShadow: 'var(--card-shadow)'
                }}>
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary)', fontWeight: 700, marginBottom: '4px' }}>
                      Active Prompt • {activeQuestion.category}
                    </div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 10px 0', lineHeight: 1.4 }}>
                      {activeQuestion.question}
                    </h3>
                    <div style={{ 
                      background: 'var(--bg-alt)', 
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
                        background: 'var(--bg-alt)',
                        color: 'var(--text-main)',
                        fontSize: '0.92rem',
                        lineHeight: 1.6,
                        fontFamily: 'inherit',
                        outline: 'none',
                        resize: 'vertical',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      className="btn-primary"
                      onClick={handleEvaluate}
                      disabled={evaluating || !answerText.trim()}
                      style={{
                        flex: 1,
                        padding: '12px 20px',
                        fontSize: '0.92rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      <Send size={15} />
                      {evaluating ? 'Evaluating Answer...' : 'Evaluate My Answer'}
                    </button>
                    {answerText && (
                      <button
                        onClick={() => {
                          setAnswerText('');
                          setEvaluation(null);
                        }}
                        style={{
                          padding: '12px 16px',
                          borderRadius: '8px',
                          border: '1px solid var(--border-color)',
                          background: 'transparent',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                        title="Clear answer"
                      >
                        <RotateCcw size={15} /> Clear
                      </button>
                    )}
                  </div>

                  {/* Evaluation Result Card */}
                  {evaluation && (
                    <div style={{
                      marginTop: '28px',
                      paddingTop: '24px',
                      borderTop: '1px solid var(--border-color)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <CheckCircle2 size={18} style={{ color: '#10B981' }} />
                        <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>
                          Explainable Practice Assessment
                        </h4>
                      </div>

                      {/* Score Metrics */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '20px' }}>
                        <div style={{ background: 'var(--bg-alt)', padding: '14px', borderRadius: '10px', textAlign: 'center' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Clarity</div>
                          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)', marginTop: '4px' }}>
                            {evaluation.clarity_score}/100
                          </div>
                        </div>
                        <div style={{ background: 'var(--bg-alt)', padding: '14px', borderRadius: '10px', textAlign: 'center' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Specificity</div>
                          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '4px' }}>
                            {evaluation.specificity_score}/100
                          </div>
                        </div>
                        <div style={{ background: 'var(--bg-alt)', padding: '14px', borderRadius: '10px', textAlign: 'center' }}>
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
                        background: 'var(--primary-glow)', 
                        padding: '12px 16px', 
                        borderRadius: '10px', 
                        fontSize: '0.88rem', 
                        lineHeight: 1.5,
                        color: 'var(--text-main)'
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
          <strong>Honesty Notice • निष्ठा:</strong> All mock interview scenarios are generated for rehearsal purposes. Answers are evaluated against an explainable 3-pillar rubric (Structure & Clarity, Technical Specificity, Measurable Evidence). We do not assign arbitrary pass/fail hiring decisions.
        </div>
      </main>
    </div>
  );
};

export default InterviewPage;
