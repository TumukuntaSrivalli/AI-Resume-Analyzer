import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, Compass, ShieldCheck, ArrowRight,
  Target, Layers, HelpCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';

export const AboutPage = () => {
  const navigate = useNavigate();

  const rubricCriteria = [
    {
      title: 'Skill Coverage',
      points: '30 pts',
      percentage: '30%',
      devanagari: 'कौशल विस्तार',
      description: 'Calculates the direct lexical and semantic overlap between the technical skills listed in the candidate resume and the job specification requirements.'
    },
    {
      title: 'Experience Relevance & Seniority',
      points: '20 pts',
      percentage: '20%',
      devanagari: 'अनुभव प्रासंगिकता',
      description: 'Assesses career progression, professional tenure alignment, and whether the roles held match the responsibility level demanded.'
    },
    {
      title: 'Projects & Practical Evidence',
      points: '15 pts',
      percentage: '15%',
      devanagari: 'परियोजना एवं प्रमाण',
      description: 'Checks for substantive engineering capstones, GitHub repository links, live deployments, and concrete application builds.'
    },
    {
      title: 'Job Requirement Coverage',
      points: '15 pts',
      percentage: '15%',
      devanagari: 'आवश्यकता पूर्ति',
      description: 'Verifies whether core prerequisite responsibilities (e.g. cloud hosting, relational modeling, API design) are explicitly addressed.'
    },
    {
      title: 'Achievement Specificity & Metrics',
      points: '10 pts',
      percentage: '10%',
      devanagari: 'मात्रात्मक परिणाम',
      description: 'Evaluates the presence of quantified impact metrics (%, latency ms, dollar savings, user scale) following the Google X-Y-Z formula.'
    },
    {
      title: 'Readability & Structure',
      points: '10 pts',
      percentage: '10%',
      devanagari: 'संरचना एवं स्पष्टता',
      description: 'Evaluates logical heading hierarchy, absence of cluttered parsing traps, clear chronological ordering, and professional formatting.'
    }
  ];

  const pillars = [
    { title: 'Dishā (दिशा)', sub: 'Direction', desc: 'Curated technical pathways detailing beginner to advanced roadmaps.' },
    { title: 'Kaushal (कौशल)', sub: 'Skills', desc: 'Granular skill matrices identifying exact gaps against real market demand.' },
    { title: 'Abhyāsa (अभ्यास)', sub: 'Practice', desc: 'Mock technical and STAR behavioral scenarios with instant structured evaluation.' },
    { title: 'Pragati (प्रगति)', sub: 'Progress', desc: 'Visual milestone tracking and honest time-to-mastery estimates.' },
    { title: 'Pramāṇa (प्रमाण)', sub: 'Evidence', desc: 'Working code, live deployment links, and public capstone proofs over empty claims.' },
    { title: 'Sankalp (संकल्प)', sub: 'Commitment', desc: 'A 7-phase disciplined learning blueprint from fundamentals to hiring screens.' },
    { title: 'Vikās (विकास)', sub: 'Refinement', desc: 'Impact-focused bullet refiner turning passive task lists into quantified accomplishments.' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />

      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'var(--primary-glow)', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '20px' }}>
            <Compass size={14} />
            <span>CareerPath AI — The Philosophy</span>
          </div>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 16px 0', lineHeight: 1.2 }}>
            "Your Skills. Your Next Opportunity."
          </h1>
          <p style={{ fontSize: '1.4rem', color: 'var(--primary)', fontWeight: 600, margin: '0 0 20px 0' }}>
            Intelligent Resume Analyzer &amp; Career Learning Platform
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '740px', margin: '0 auto', lineHeight: 1.7 }}>
            CareerPath AI was created to replace the opaque, deceptive commercial resume industry with transparent, explainable career engineering based on verifiable proof.
          </p>
        </div>

        {/* Section 1: The 7 Sanskrit Pillars */}
        <div style={{ marginBottom: '64px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 12px 0', textAlign: 'center' }}>
            The Seven Pillars of Career Mastery
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', textAlign: 'center', maxWidth: '640px', margin: '0 auto 36px', lineHeight: 1.6 }}>
            Rooted in timeless principles of dedicated practice, clear direction, and empirical evidence.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {pillars.map((p, idx) => (
              <div
                key={idx}
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '14px',
                  padding: '24px',
                  boxShadow: 'var(--card-shadow)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                  <h3 className="devanagari" style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary)' }}>
                    {p.title}
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    {p.sub}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Why We Reject the "ATS Score" Myth */}
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          borderRadius: '20px',
          padding: '36px',
          marginBottom: '64px',
          boxShadow: 'var(--card-shadow)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <HelpCircle size={24} style={{ color: 'var(--secondary)' }} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>
              The Truth About "ATS Scores"
            </h2>
          </div>

          <div style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ margin: 0 }}>
              Many online resume checkers claim to calculate a proprietary <strong>"ATS Pass/Fail Score"</strong> (e.g. <em>"Your resume has an 82% ATS score and will be rejected by Google"</em>). This is technically inaccurate and predatory marketing.
            </p>
            <p style={{ margin: 0 }}>
              Real Applicant Tracking Systems (such as Greenhouse, Lever, Workday, and BambooHR) are primarily relational databases. They index candidate resumes and allow human recruiters to filter candidates by keywords, location, and years of experience. <strong>They do not assign magical percentage scores to reject resumes automatically.</strong>
            </p>
            <p style={{ margin: 0 }}>
              At CareerPath AI, we never assign fake "ATS scores". Instead, we provide an <strong>Explainable Match Estimate</strong> calculated using an open, fully documented 6-criteria rubric.
            </p>
          </div>
        </div>

        {/* Section 3: The 6-Criteria Rubric Breakdown */}
        <div style={{ marginBottom: '64px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '8px' }}>
              <Layers size={14} /> Open Mathematical Rubric (100 Points Total)
            </div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0 }}>
              How We Estimate Match Alignment
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
            {rubricCriteria.map((c, idx) => (
              <div
                key={idx}
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  padding: '24px',
                  boxShadow: 'var(--card-shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '100px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      background: 'var(--primary-glow)',
                      color: 'var(--primary)'
                    }}>
                      Weight: {c.points} ({c.percentage})
                    </span>
                    <span className="devanagari" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {c.devanagari}
                    </span>
                  </div>

                  <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', fontWeight: 700 }}>
                    {c.title}
                  </h3>

                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {c.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Privacy & Ethics */}
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          borderRadius: '20px',
          padding: '32px',
          marginBottom: '64px',
          display: 'flex',
          gap: '24px',
          alignItems: 'flex-start'
        }}>
          <ShieldCheck size={36} style={{ color: '#10B981', flexShrink: 0 }} />
          <div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.25rem', fontWeight: 800 }}>
              Built for Candidate Sovereignty
            </h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              CareerPath AI is designed to empower software engineers with uncompromised data integrity. We do not invent metrics, scrape your contact information for recruiters, or lock fundamental insights behind artificial paywalls. All algorithms and scoring weights are transparent and auditable.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div style={{
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.12) 0%, rgba(34, 211, 238, 0.08) 100%)',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          borderRadius: '20px',
          padding: '48px 24px'
        }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '0 0 12px 0' }}>
            Ready to Take Control of Your Career Path?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '580px', margin: '0 auto 24px', lineHeight: 1.6 }}>
            Upload your resume for an explainable 6-criteria audit, explore skill roadmaps, or practice interview questions.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => navigate('/analyze')} style={{ padding: '12px 24px', fontSize: '0.95rem' }}>
              <Sparkles size={16} /> Analyze Your Resume
            </button>
            <button
              onClick={() => navigate('/roadmap')}
              style={{
                padding: '12px 24px',
                borderRadius: '10px',
                border: '1px solid var(--border-color)',
                background: 'var(--card-bg)',
                color: 'var(--text-main)',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Target size={16} /> Explore 7-Phase Roadmap <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;
