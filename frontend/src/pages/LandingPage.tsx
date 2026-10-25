import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Compass,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ChevronRight,
  Layers,
  FileText,
  Target,
  Terminal,
  Server,
  Cloud,
  Database,
  Lock,
  Palette
} from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { useTheme } from '../context/ThemeContext';
import Navbar from '../components/Navbar';
import BrandLogo from '../components/BrandLogo';
import styles from './LandingPage.module.css';
import 'react-circular-progressbar/dist/styles.css';

// 8 Career Cards Data for Section 5
const EIGHT_CAREERS = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    devanagari: 'एआई एवं मशीन लर्निंग',
    level: 'Mid to Senior',
    desc: 'Develop predictive statistical models, neural networks, and generative RAG pipelines.',
    skills: ['Python', 'PyTorch', 'FastAPI', 'Scikit-Learn', 'RAG'],
    icon: Cpu
  },
  {
    id: 'full-stack',
    title: 'Full-Stack Engineer',
    devanagari: 'पूर्ण-स्टैक अभियंता',
    level: 'Mid-Level',
    desc: 'Build scalable web applications across modern React frontends and cloud-backed microservices.',
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    icon: Layers
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    devanagari: 'डेटा विश्लेषक',
    level: 'Entry to Mid',
    desc: 'Turn raw operational records into actionable executive dashboards, KPI metrics, and cohort analysis.',
    skills: ['SQL', 'Python', 'Tableau', 'Excel', 'Statistics'],
    icon: Database
  },
  {
    id: 'cloud',
    title: 'Cloud Architect',
    devanagari: 'क्लाउड अभियंता',
    level: 'Mid to Senior',
    desc: 'Design, provision, and secure fault-tolerant multi-region cloud infrastructures and VPC networks.',
    skills: ['AWS', 'Docker', 'Terraform', 'Kubernetes', 'Linux'],
    icon: Cloud
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Analyst',
    devanagari: 'साइबर सुरक्षा विश्लेषक',
    level: 'Entry to Mid',
    desc: 'Defend digital infrastructure by analyzing threat intelligence, vulnerability scans, and SIEM logs.',
    skills: ['Network Security', 'Linux', 'Splunk', 'Wireshark', 'OWASP'],
    icon: Lock
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Product Designer',
    devanagari: 'उत्पाद डिज़ाइनर',
    level: 'Entry to Mid',
    desc: 'Craft intuitive, accessible digital experiences, design systems, and responsive interactive prototypes.',
    skills: ['Figma', 'User Research', 'Design Systems', 'WCAG', 'Wireframing'],
    icon: Palette
  },
  {
    id: 'backend',
    title: 'Backend Systems Engineer',
    devanagari: 'बैकएंड प्रणाली अभियंता',
    level: 'Mid-Level',
    desc: 'Engineer resilient database transaction schemas, low-latency APIs, and asynchronous message queues.',
    skills: ['Python', 'PostgreSQL', 'Redis', 'Docker', 'System Design'],
    icon: Server
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    devanagari: 'डेटा वैज्ञानिक',
    level: 'Mid to Senior',
    desc: 'Apply rigorous inferential statistics, experimentation, and machine learning to high-impact challenges.',
    skills: ['Python', 'SQL', 'Predictive Modeling', 'Hypothesis Testing', 'R'],
    icon: Target
  }
];

// 8 Learning Cards for Section 6
const EIGHT_LEARNING_CARDS = [
  {
    skill: 'Python for Engineers',
    why: 'The standard language for backend APIs, data pipelines, automation, and AI models.',
    duration: '3-4 weeks (6 hrs/wk)',
    prereq: 'Basic arithmetic & algorithmic logic',
    project: 'Log File Analyzer CLI with Summary Reports',
    status: 'In progress',
    url: 'https://docs.python.org/3/tutorial/',
    resource: 'Python Docs Tutorial'
  },
  {
    skill: 'Data Structures & Algorithms',
    why: 'Enables writing memory-efficient, optimal algorithms that pass technical engineering screens.',
    duration: '4-6 weeks (8 hrs/wk)',
    prereq: 'Proficiency in Python or JavaScript',
    project: 'In-Memory Cache with LRU Eviction',
    status: 'In progress',
    url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
    resource: 'MIT OpenCourseWare Algorithms'
  },
  {
    skill: 'SQL & Relational Schemas',
    why: 'Vital for querying databases, managing transactions, and modeling multi-table relationships.',
    duration: '2-3 weeks (5 hrs/wk)',
    prereq: 'Familiarity with tabular records',
    project: 'E-Commerce Schema with Multi-JOIN Analytics',
    status: 'Completed',
    url: 'https://mode.com/sql-tutorial/',
    resource: 'Mode SQL Tutorial'
  },
  {
    skill: 'Machine Learning Basics',
    why: 'Allows integrating intelligent classification and predictive signals into software products.',
    duration: '4-5 weeks (8 hrs/wk)',
    prereq: 'Python & basic statistical variance',
    project: 'House Price Prediction with Regression',
    status: 'Not started',
    url: 'https://scikit-learn.org/stable/tutorial/index.html',
    resource: 'Scikit-Learn Guide'
  },
  {
    skill: 'RESTful API Architecture',
    why: 'The standard communication bridge connecting client applications with backend microservices.',
    duration: '2 weeks (6 hrs/wk)',
    prereq: 'HTTP protocols & JSON structure',
    project: 'CRUD API with Authentication & Pagination',
    status: 'Completed',
    url: 'https://fastapi.tiangolo.com/tutorial/',
    resource: 'FastAPI Interactive Tutorial'
  },
  {
    skill: 'Cloud Primitives (AWS)',
    why: 'Modern enterprise applications run on managed cloud compute, storage, and IAM infrastructure.',
    duration: '3 weeks (6 hrs/wk)',
    prereq: 'Linux commands & networking',
    project: 'Serverless Static Site with S3 & CloudFront',
    status: 'In progress',
    url: 'https://aws.amazon.com/getting-started/',
    resource: 'AWS Getting Started Hub'
  },
  {
    skill: 'Git Collaborative Workflows',
    why: 'Universally required across 100% of engineering teams for multi-developer version control.',
    duration: '1 week (4 hrs/wk)',
    prereq: 'Terminal commands basics',
    project: 'Pull Request with Rebase & Conflict Resolution',
    status: 'Completed',
    url: 'https://git-scm.com/book/en/v2',
    resource: 'Pro Git Community Book'
  },
  {
    skill: 'Modern React & TypeScript',
    why: 'Dominant component architecture for web applications and real-time enterprise dashboards.',
    duration: '3-4 weeks (7 hrs/wk)',
    prereq: 'JavaScript ES6+ fundamentals',
    project: 'Interactive Analytics Dashboard',
    status: 'In progress',
    url: 'https://react.dev/learn',
    resource: 'Official React Documentation'
  }
];

// 6 Interactive Journey Stages for Section 7
const JOURNEY_STAGES = [
  {
    step: 1,
    title: 'Current Skills',
    sanskrit: 'विद्यमान कौशल',
    desc: 'Our semantic parser extracts every programming language, tool, and framework from your existing resume.',
    actionLabel: 'Audit My Resume',
    route: '/analyze'
  },
  {
    step: 2,
    title: 'Skill Gaps',
    sanskrit: 'कौशल अंतर',
    desc: 'Compare your verified profile against real job descriptions to identify missing or partial competencies.',
    actionLabel: 'View Skill Gaps',
    route: '/skills'
  },
  {
    step: 3,
    title: 'Learning Projects',
    sanskrit: 'परियोजनाएं',
    desc: 'Build targeted, practical capstones with defined deliverables to turn knowledge into functional code.',
    actionLabel: 'Explore Roadmaps',
    route: '/roadmap'
  },
  {
    step: 4,
    title: 'Portfolio Evidence',
    sanskrit: 'प्रमाण (Proof)',
    desc: 'Attach verifiable GitHub repositories, demo links, and project summaries to substantiate your skills.',
    actionLabel: 'Attach Proof of Skills',
    route: '/portfolio'
  },
  {
    step: 5,
    title: 'Interview Prep',
    sanskrit: 'अभ्यास (Practice)',
    desc: 'Rehearse role-specific technical, architectural, and behavioral questions with instant AI feedback.',
    actionLabel: 'Practice Questions',
    route: '/interview'
  },
  {
    step: 6,
    title: 'Career Readiness',
    sanskrit: 'अवसर (Opportunity)',
    desc: 'Export your optimized resume in multiple professional styles and apply with grounded confidence.',
    actionLabel: 'Open Resume Editor',
    route: '/editor'
  }
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className={styles.container}>
      <Navbar />

      <main className={styles.main}>
        {/* ── 1. HERO SECTION ── */}
        <section className={styles.heroGrid}>
          <div className={styles.heroLeft}>
            <div className={styles.heroBadge}>
              <Sparkles size={13} /> Your Personal AI Career Companion
            </div>

            <h1 className={styles.heroTitle}>
              Your Career Deserves More Than a{' '}
              <span className={styles.heroGradientWords}>Resume Score.</span>
            </h1>

            <p className={styles.heroSubtitle}>
              Kaushal Marg bridges the gap between where your resume stands and where your ambitions lead. Uncover explainable match estimates, precise skill gap diagnostics, and guided roadmaps.
            </p>

            <div className={styles.heroCtas}>
              <button
                className="btn-primary"
                style={{ fontSize: '1.02rem', padding: '14px 30px' }}
                onClick={() => navigate('/analyze')}
              >
                Analyze My Resume <ArrowRight size={18} />
              </button>
              <button
                className="btn-secondary"
                style={{ fontSize: '1rem', padding: '13px 24px' }}
                onClick={() => navigate('/careers')}
              >
                Explore Career Paths
              </button>
            </div>

            <div className={styles.heroBenefits}>
              <div className={styles.benefitItem}>
                <span className={styles.benefitDot} />
                <span>Personalized resume insights</span>
              </div>
              <div className={styles.benefitItem}>
                <span className={styles.benefitDot} />
                <span>Skill-gap analysis</span>
              </div>
              <div className={styles.benefitItem}>
                <span className={styles.benefitDot} />
                <span>Career roadmaps</span>
              </div>
            </div>
          </div>

          {/* Right Depth Visual */}
          <div className={styles.heroRight}>
            <div className={styles.depthContainer}>
              <div className={styles.floatingResume}>
                <div className={styles.miniCardTop}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className={styles.miniAvatar}>KM</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Rahul Sharma</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Full-Stack Engineer</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--success)', background: 'var(--success-subtle)', padding: '3px 8px', borderRadius: '9999px' }}>
                    Active
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.78rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Skill Coverage</span>
                    <strong style={{ color: 'var(--text-primary)' }}>25 / 30 pts</strong>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'var(--ring-trail)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '83%', height: '100%', background: 'var(--violet)', borderRadius: '4px' }} />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    <span>Achievement Specificity</span>
                    <strong style={{ color: 'var(--text-primary)' }}>8 / 10 pts</strong>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'var(--ring-trail)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '80%', height: '100%', background: 'var(--cyan)', borderRadius: '4px' }} />
                  </div>
                </div>
              </div>

              {/* Floating Match Ring */}
              <motion.div
                className={styles.floatScoreRing}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              >
                <div style={{ width: 68, height: 68 }}>
                  <CircularProgressbar
                    value={82}
                    text="82%"
                    styles={buildStyles({
                      pathColor: 'var(--primary)',
                      textColor: isDark ? '#F8FAFC' : '#182033',
                      trailColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(203, 213, 225, 0.6)',
                      textSize: '24px'
                    })}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                  Match Estimate
                </span>
              </motion.div>

              {/* Floating Mini Career Path */}
              <motion.div
                className={styles.floatPathCard}
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              >
                <Compass size={22} style={{ color: 'var(--violet)' }} />
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    Dishā Roadmap
                  </div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
                    2 of 5 Milestones Completed
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── 2. INSPIRATION SECTION ── */}
        <section className={styles.inspirationSection}>
          <div className={styles.inspirationGrid}>
            <div className={styles.quoteCard}>
              <p className={styles.quoteText}>
                "A resume is a historical record of where you were; your skill roadmap is the living architecture of where you are going."
              </p>
              <span className={styles.quoteOrigin}>
                — Kaushal Marg Career Philosophy
              </span>
            </div>

            <div className={styles.nextStepCard}>
              <div>
                <h3 className={styles.nextStepTitle}>Your Next Intentional Step</h3>
                <p className={styles.nextStepDesc}>
                  Select your target role today. Our explainable matching rubric compares your current evidence against exact job requirements, highlighting the highest-return skills to master first.
                </p>
              </div>
              <button
                className="btn-secondary"
                style={{ width: 'fit-content', fontSize: '0.85rem' }}
                onClick={() => navigate('/careers')}
              >
                Explore All 9 Roles <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* ── 3. CAPABILITY STRIP ── */}
        <section className={styles.stripSection}>
          <div className={styles.stripGrid}>
            <div className={styles.stripItem}>
              <div className={styles.stripIconWrap}><FileText size={20} /></div>
              <div>
                <h4>Resume Intelligence</h4>
                <p>Transparent 6-criteria rubric matching</p>
              </div>
            </div>

            <div className={styles.stripItem}>
              <div className={styles.stripIconWrap}><Target size={20} /></div>
              <div>
                <h4>Skill Discovery</h4>
                <p>Pinpoint missing high-impact qualifications</p>
              </div>
            </div>

            <div className={styles.stripItem}>
              <div className={styles.stripIconWrap}><Compass size={20} /></div>
              <div>
                <h4>Career Planning</h4>
                <p>7-phase roadmaps from beginner to mastery</p>
              </div>
            </div>

            <div className={styles.stripItem}>
              <div className={styles.stripIconWrap}><Terminal size={20} /></div>
              <div>
                <h4>Interview Readiness</h4>
                <p>AI feedback on clarity, metrics &amp; evidence</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. HOW IT WORKS ── */}
        <section className={styles.howSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionBadge}>Simple 4-Step Process</div>
            <h2 className={styles.sectionTitle}>
              From Skill Assessment to <span className="gradient-text">Opportunity</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              A transparent, grounded methodology designed to turn career aspirations into tangible progress.
            </p>
          </div>

          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>01</div>
              <h3 className={styles.stepTitle}>Upload Resume</h3>
              <p className={styles.stepDesc}>
                Drop your digital PDF, DOCX, or text file. Text is parsed safely with zero untrusted directive execution.
              </p>
            </div>

            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>02</div>
              <h3 className={styles.stepTitle}>Choose Target Role</h3>
              <p className={styles.stepDesc}>
                Select from 9 tech specializations or paste a custom job posting to anchor your evaluation.
              </p>
            </div>

            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>03</div>
              <h3 className={styles.stepTitle}>See Strengths &amp; Gaps</h3>
              <p className={styles.stepDesc}>
                Review explainable match scores broken down across skill coverage, experience, and quantitative metrics.
              </p>
            </div>

            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>04</div>
              <h3 className={styles.stepTitle}>Follow Guided Plan</h3>
              <p className={styles.stepDesc}>
                Rephrase weak bullet points in the editor, practice technical interview questions, and build portfolio proof.
              </p>
            </div>
          </div>
        </section>

        {/* ── 5. EIGHT CAREER CARDS ── */}
        <section className={styles.careersSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionBadge}>Dishā (दिशा) • Career Paths</div>
            <h2 className={styles.sectionTitle}>
              Curated Specializations for the <span className="gradient-text">Modern Tech Landscape</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              Explore verified prerequisites, beginner-to-advanced progression paths, and interactive skill graphs.
            </p>
          </div>

          <div className={styles.careerGrid}>
            {EIGHT_CAREERS.map((career) => (
              <div key={career.id} className={styles.careerCard}>
                <div>
                  <div className={styles.careerTop}>
                    <div className={styles.careerIcon}>
                      <career.icon size={22} />
                    </div>
                    <span className={styles.careerLevel}>{career.level}</span>
                  </div>
                  <h3 className={styles.careerTitle}>{career.title}</h3>
                  <div className={`${styles.careerDevanagari} devanagari`}>{career.devanagari}</div>
                  <p className={styles.careerDesc}>{career.desc}</p>
                  <div className={styles.careerSkills}>
                    {career.skills.map((s) => (
                      <span key={s} className={styles.careerSkillTag}>{s}</span>
                    ))}
                  </div>
                </div>

                <button
                  className={`btn-secondary ${styles.exploreBtn}`}
                  onClick={() => navigate(`/careers/${career.id}`)}
                >
                  Explore Path <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ── 6. LEARNING MILESTONES ── */}
        <section className={styles.learningSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionBadge}>Kaushal (कौशल) • Skill Development</div>
            <h2 className={styles.sectionTitle}>
              Turn Your Skill Gaps Into Your <span className="gradient-text">Next Milestone</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              Direct learning units linking to genuine public tutorials and real capstone projects.
            </p>
          </div>

          <div className={styles.learningGrid}>
            {EIGHT_LEARNING_CARDS.map((card, i) => (
              <div key={i} className={styles.learningCard}>
                <div>
                  <h3 className={styles.learningSkill}>{card.skill}</h3>
                  <p className={styles.learningWhy}>{card.why}</p>

                  <div className={styles.learningMeta}>
                    <div><strong>Duration:</strong> {card.duration}</div>
                    <div><strong>Prereq:</strong> {card.prereq}</div>
                    <div><strong>Project:</strong> {card.project}</div>
                  </div>
                </div>

                <div className={styles.learningAction}>
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ width: '100%', fontSize: '0.8rem', padding: '8px 12px' }}
                  >
                    <span>{card.resource}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 7. INTERACTIVE JOURNEY ── */}
        <section className={styles.journeySection}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionBadge}>Sankalp (संकल्प) • The Full Journey</div>
            <h2 className={styles.sectionTitle}>
              Six Stages From Learning to <span className="gradient-text">Interview Success</span>
            </h2>
            <p className={styles.sectionSubtitle}>
              Click each stage to explore how Kaushal Marg guides you through every transition point.
            </p>
          </div>

          <div className={styles.journeyStages}>
            {JOURNEY_STAGES.map((stg, i) => (
              <button
                key={stg.step}
                className={`${styles.journeyTab} ${activeStage === i ? styles.journeyTabActive : ''}`}
                onClick={() => setActiveStage(i)}
              >
                <span className={styles.journeyStepNum}>Stage 0{stg.step}</span>
                <span className={styles.journeyStepName}>{stg.title}</span>
                <span className="devanagari" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{stg.sanskrit}</span>
              </button>
            ))}
          </div>

          <div className={styles.journeyDetailBox}>
            <div style={{ maxWidth: '640px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--violet)', fontWeight: 700, fontSize: '0.8rem', marginBottom: '8px' }}>
                <CheckCircle2 size={16} /> STAGE 0{JOURNEY_STAGES[activeStage].step} • {JOURNEY_STAGES[activeStage].sanskrit}
              </div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
                {JOURNEY_STAGES[activeStage].title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {JOURNEY_STAGES[activeStage].desc}
              </p>
            </div>

            <button
              className="btn-primary"
              style={{ padding: '12px 24px', fontSize: '0.95rem', flexShrink: 0 }}
              onClick={() => navigate(JOURNEY_STAGES[activeStage].route)}
            >
              {JOURNEY_STAGES[activeStage].actionLabel} <ArrowRight size={16} />
            </button>
          </div>
        </section>

        {/* ── 8. SAMPLE ANALYSIS PREVIEW ── */}
        <section className={styles.sampleSection}>
          <div className={styles.samplePreviewCard}>
            <div className="demo-banner">
              <AlertTriangle size={18} />
              <span>DEMO DATA — Illustrative results, not a real resume analysis.</span>
            </div>

            <div className={styles.sampleGrid}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <div style={{ width: 130, height: 130, marginBottom: '12px' }}>
                  <CircularProgressbar
                    value={82}
                    text="82%"
                    styles={buildStyles({
                      pathColor: 'var(--primary)',
                      textColor: isDark ? '#F8FAFC' : '#182033',
                      trailColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(203, 213, 225, 0.6)',
                      textSize: '22px'
                    })}
                  />
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Explainable Match Estimate
                </h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Benchmark against Full-Stack JD
                </p>
              </div>

              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--success)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={16} /> Verified Skills Found (6)
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {['Python', 'JavaScript', 'React', 'SQL', 'Git', 'REST API'].map((s) => (
                    <span
                      key={s}
                      style={{
                        background: 'var(--success-subtle)',
                        color: 'var(--success)',
                        border: '1px solid var(--success-border)',
                        padding: '3px 10px',
                        borderRadius: '6px',
                        fontSize: '0.78rem',
                        fontWeight: 600
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertTriangle size={16} /> Not Found in Resume (3)
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['AWS Cloud', 'Docker Containers', 'CI/CD Pipelines'].map((s) => (
                    <span
                      key={s}
                      style={{
                        background: 'var(--danger-subtle)',
                        color: 'var(--danger)',
                        border: '1px solid var(--danger-border)',
                        padding: '3px 10px',
                        borderRadius: '6px',
                        fontSize: '0.78rem',
                        fontWeight: 600
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ background: 'var(--input-bg)', padding: '20px', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
                  Rubric Breakdown (Max 100)
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.78rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Skill Coverage (30 pts)</span>
                    <strong style={{ color: 'var(--text-primary)' }}>25 / 30</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Experience Depth (20 pts)</span>
                    <strong style={{ color: 'var(--text-primary)' }}>17 / 20</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Project Evidence (15 pts)</span>
                    <strong style={{ color: 'var(--text-primary)' }}>13 / 15</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Requirement Alignment (15 pts)</span>
                    <strong style={{ color: 'var(--text-primary)' }}>12 / 15</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Specific Metrics (10 pts)</span>
                    <strong style={{ color: 'var(--text-primary)' }}>8 / 10</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Readability &amp; Headers (10 pts)</span>
                    <strong style={{ color: 'var(--text-primary)' }}>7 / 10</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. FINAL CTA ── */}
        <section className={styles.finalCtaSection}>
          <div className={styles.finalCtaCard}>
            <h2 className={styles.finalCtaTitle}>Your Next Chapter Starts Here.</h2>
            <p className={styles.finalCtaSub}>
              Evaluate your current resume, eliminate blind spots, and build a career grounded in demonstrable capability.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <button
                className="btn-primary"
                style={{ fontSize: '1.02rem', padding: '14px 32px' }}
                onClick={() => navigate('/analyze')}
              >
                Analyze My Resume <ArrowRight size={18} />
              </button>
              <button
                className="btn-secondary"
                style={{ fontSize: '1rem', padding: '14px 28px' }}
                onClick={() => navigate('/careers')}
              >
                Explore All 9 Careers
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ── 10. FOOTER ── */}
      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrandCol}>
            <BrandLogo size={32} />
            <p>
              कौशल से अवसर तक. From skill to opportunity. Kaushal Marg is an explainable, ethical career companion built for modern engineers and analysts.
            </p>
          </div>

          <div className={styles.footerCol}>
            <h5>Explore</h5>
            <ul>
              <li><a href="/analyze">Resume Analyzer</a></li>
              <li><a href="/careers">Career Paths</a></li>
              <li><a href="/skills">Skill Gap Matrix</a></li>
              <li><a href="/roadmap">7-Phase Roadmap</a></li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h5>Practice &amp; Proof</h5>
            <ul>
              <li><a href="/interview">Interview Simulator</a></li>
              <li><a href="/editor">Vikās Resume Editor</a></li>
              <li><a href="/portfolio">Proof-of-Skills</a></li>
              <li><a href="/settings">Settings &amp; Data Control</a></li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h5>Transparency</h5>
            <ul>
              <li><a href="/about">Rubric Methodology</a></li>
              <li><a href="/about#privacy">Privacy &amp; Data Retention</a></li>
              <li><a href="/about#terms">Terms of Service</a></li>
              <li><a href="mailto:support@kaushalmarg.local">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div>© {new Date().getFullYear()} Kaushal Marg (कौशल मार्ग). All rights reserved.</div>
          <div>Honest AI Career Guidance • Zero Fabricated Claims</div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
