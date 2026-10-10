import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BrainCircuit, MousePointer2, Upload, Target, Zap, TrendingUp,
  BarChart2, Shield, CheckCircle2, ArrowRight, Star, Users, FileText, Award
} from 'lucide-react';
import ParticleHero from '../components/ParticleHero';
import styles from './LandingPage.module.css';

const StatCard = ({ value, label, icon: Icon, color }: any) => (
  <motion.div
    className={styles.statCard}
    whileHover={{ scale: 1.05, y: -4 }}
    transition={{ type: 'spring', stiffness: 300 }}
  >
    <div className={styles.statIcon} style={{ color }}>
      <Icon size={24} />
    </div>
    <div className={styles.statValue} style={{ color }}>{value}</div>
    <div className={styles.statLabel}>{label}</div>
  </motion.div>
);

const FeatureCard = ({ icon: Icon, title, description, color, delay }: any) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' } as any);
  return (
    <motion.div
      ref={ref}
      className={styles.featureCard}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -6 }}
    >
      <div className={styles.featureIconWrap} style={{ background: `${color}18`, border: `1px solid ${color}44` }}>
        <Icon size={28} style={{ color }} />
      </div>
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDesc}>{description}</p>
    </motion.div>
  );
};

const StepCard = ({ step, title, description, icon: Icon }: any) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' } as any);
  return (
    <motion.div
      ref={ref}
      className={styles.stepCard}
      initial={{ opacity: 0, x: step % 2 === 0 ? 40 : -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: step * 0.15 }}
    >
      <div className={styles.stepNumber}>{String(step).padStart(2, '0')}</div>
      <div className={styles.stepIconWrap}><Icon size={22} /></div>
      <h3 className={styles.stepTitle}>{title}</h3>
      <p className={styles.stepDesc}>{description}</p>
    </motion.div>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const inViewBottom = useInView(bottomRef, { once: true } as any);

  return (
    <div className={styles.container}>
      {/* 3D Background – covers only the hero section */}
      <ParticleHero />

      {/* ── NAVBAR ── */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <BrainCircuit className={styles.icon} size={28} />
          <span>AI Resume Analyzer</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#features" className={styles.navLink}>Features</a>
          <a href="#how-it-works" className={styles.navLink}>How it Works</a>
          <button className="btn-secondary" onClick={() => navigate('/history')}>History</button>
          <button className={`btn-primary ${styles.navCta}`} onClick={() => navigate('/analyze')}>
            Get Started
          </button>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <main className={styles.main}>
        <div className={styles.contentGrid}>
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={styles.heroText}
          >
            <motion.div
              className={styles.badge}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Zap size={12} /> AI-Powered Career Intelligence
            </motion.div>

            <h1 className={styles.title}>
              Turn your resume into your{' '}
              <span className="gradient-text">career strategy.</span>
            </h1>
            <p className={styles.subtitle}>
              AI-powered resume analysis, job matching, skill-gap insights and personalized
              recommendations — all in one powerful platform.
            </p>

            <motion.div
              className={styles.journeyPill}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              {['Upload Resume', 'AI Analysis', 'Skill Gap', 'Career Growth'].map((step, i) => (
                <React.Fragment key={step}>
                  <span className={styles.journeyStep}>{step}</span>
                  {i < 3 && <ArrowRight size={12} className={styles.journeyArrow} />}
                </React.Fragment>
              ))}
            </motion.div>

            <div className={styles.ctaGroup}>
              <button className={`${styles.ctaButton} btn-primary`} onClick={() => navigate('/analyze')}>
                Analyze My Resume <ArrowRight size={18} />
              </button>
              <button className={`btn-secondary ${styles.ctaButtonOutline}`} onClick={() => navigate('/analyze')}>
                Explore Demo
              </button>
            </div>

            <div className={styles.trustRow}>
              <div className={styles.trustAvatars}>
                {['#4f46e5', '#06b6d4', '#10b981', '#f59e0b'].map((c, i) => (
                  <div key={i} className={styles.avatar} style={{ background: c, zIndex: 4 - i }} />
                ))}
              </div>
              <span className={styles.trustText}>
                <Star size={12} fill="#f59e0b" color="#f59e0b" /> Trusted by 10,000+ job seekers
              </span>
            </div>
          </motion.div>

          {/* Right: Floating cards overlay the 3D */}
          <div className={styles.visualOverlay}>
            <motion.div
              className={styles.dragTooltip}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <MousePointer2 size={14} /> Drag to explore
            </motion.div>
            <motion.div className={`${styles.floatingCard} ${styles.card1}`} animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}>
              <span className={styles.cardLabel}>ATS SCORE</span>
              <span className={styles.cardValue}>82%</span>
              <div className={styles.cardBar}><div className={styles.cardBarFill} style={{ width: '82%', background: 'var(--success)' }} /></div>
            </motion.div>
            <motion.div className={`${styles.floatingCard} ${styles.card2}`} animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}>
              <span className={styles.cardLabel}>JOB MATCH</span>
              <span className={styles.cardValue}>76%</span>
              <div className={styles.cardBar}><div className={styles.cardBarFill} style={{ width: '76%', background: 'var(--primary)' }} /></div>
            </motion.div>
            <motion.div className={`${styles.floatingCard} ${styles.card3}`} animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}>
              <span className={styles.cardLabel}>SKILL MATCH</span>
              <span className={styles.cardValue}>18 / 24</span>
            </motion.div>
            <motion.div className={`${styles.floatingCard} ${styles.card4}`} animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}>
              <span className={styles.cardLabel}>CAREER READINESS</span>
              <span className={styles.cardValue}>74%</span>
              <div className={styles.cardBar}><div className={styles.cardBarFill} style={{ width: '74%', background: 'var(--secondary)' }} /></div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* ── BELOW THE FOLD ── */}
      <div className={styles.belowFold}>

        {/* STATS ROW */}
        <section className={styles.statsSection}>
          <div className={styles.sectionInner}>
            <div className={styles.statsGrid}>
              <StatCard value="10K+" label="Resumes Analyzed" icon={FileText} color="#4f46e5" />
              <StatCard value="94%" label="ATS Pass Rate" icon={Shield} color="#10b981" />
              <StatCard value="3x" label="Faster Job Matching" icon={Zap} color="#f59e0b" />
              <StatCard value="500+" label="Skills Tracked" icon={Target} color="#06b6d4" />
              <StatCard value="4.9★" label="User Rating" icon={Award} color="#ec4899" />
            </div>
          </div>
        </section>

        {/* LIVE DASHBOARD PREVIEW */}
        <section className={styles.dashboardSection} ref={bottomRef}>
          <div className={styles.sectionInner}>
            <motion.div
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 30 }}
              animate={inViewBottom ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.sectionBadge}><BarChart2 size={14} /> Live Dashboard</div>
              <h2 className={styles.sectionTitle}>Your career <span className="gradient-text">at a glance</span></h2>
              <p className={styles.sectionSubtitle}>See everything about your resume in a rich, interactive dashboard.</p>
            </motion.div>

            <motion.div
              className={styles.dashboardPreview}
              initial={{ opacity: 0, y: 40 }}
              animate={inViewBottom ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className={styles.miniDashHeader}>
                <div className={styles.miniDashDots}>
                  <span style={{ background: '#ef4444' }} />
                  <span style={{ background: '#f59e0b' }} />
                  <span style={{ background: '#10b981' }} />
                </div>
                <span className={styles.miniDashTitle}>Career Intelligence Dashboard</span>
              </div>
              <div className={styles.miniDashBody}>
                <div className={styles.miniSidebar}>
                  {['Overview', 'Skill Gap', 'What-If', 'Resume X-Ray', 'ATS & Recruiter', 'Interview Prep', 'Fix My Resume'].map((item, i) => (
                    <div key={item} className={`${styles.miniNavItem} ${i === 0 ? styles.miniNavActive : ''}`}>{item}</div>
                  ))}
                </div>
                <div className={styles.miniContent}>
                  <div className={styles.miniMetrics}>
                    {[
                      { label: 'ATS Score', value: '82%', pct: 82, color: '#10b981' },
                      { label: 'Job Match', value: '76%', pct: 76, color: '#4f46e5' },
                      { label: 'Readiness', value: '74%', pct: 74, color: '#f59e0b' },
                    ].map(m => (
                      <div key={m.label} className={styles.miniMetricCard}>
                        <div className={styles.miniMetricValue} style={{ color: m.color }}>{m.value}</div>
                        <div className={styles.miniMetricLabel}>{m.label}</div>
                        <div className={styles.miniMetricBar}>
                          <div style={{ width: `${m.pct}%`, background: m.color, height: '100%', borderRadius: 4 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className={styles.miniSkillRow}>
                    <div className={styles.miniSkillTitle}>Top Missing Skills</div>
                    <div className={styles.miniSkillTags}>
                      {['AWS', 'Docker', 'GraphQL', 'CI/CD', 'Kubernetes'].map(s => (
                        <span key={s} className={styles.miniSkillTag}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className={styles.featuresSection}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionBadge}><Zap size={14} /> Features</div>
              <h2 className={styles.sectionTitle}>Everything you need to <span className="gradient-text">land the job</span></h2>
              <p className={styles.sectionSubtitle}>A complete suite of AI tools to make your resume unbeatable.</p>
            </div>
            <div className={styles.featuresGrid}>
              <FeatureCard delay={0} icon={Shield} color="#10b981" title="ATS Score Optimization" description="Simulate real Applicant Tracking Systems and get exact keyword recommendations to pass automated filters." />
              <FeatureCard delay={0.1} icon={Target} color="#4f46e5" title="Skill Gap Analysis" description="Instantly see which skills are missing for your target role with a detailed matched vs. missing breakdown." />
              <FeatureCard delay={0.2} icon={Zap} color="#f59e0b" title="What-If Simulator" description="Test different scenarios: 'What if I added AWS?' — see your ATS score change in real time." />
              <FeatureCard delay={0.3} icon={BrainCircuit} color="#06b6d4" title="Resume X-Ray" description="AI reads your resume the way a recruiter does — uncovering weak sections and impact gaps." />
              <FeatureCard delay={0.4} icon={TrendingUp} color="#ec4899" title="Career Roadmap" description="Get a personalized 30/60/90-day action plan to maximize your career trajectory." />
              <FeatureCard delay={0.5} icon={Users} color="#a855f7" title="Interview Prep" description="AI-generated behavioral and technical interview questions tailored specifically to your resume and JD." />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className={styles.howSection}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionBadge}><CheckCircle2 size={14} /> Process</div>
              <h2 className={styles.sectionTitle}>How it <span className="gradient-text">works</span></h2>
              <p className={styles.sectionSubtitle}>From upload to career clarity in under 60 seconds.</p>
            </div>
            <div className={styles.stepsGrid}>
              <StepCard step={1} icon={Upload} title="Upload Your Resume" description="Drag and drop your PDF, DOCX or TXT file. Our OCR engine extracts every detail." />
              <StepCard step={2} icon={FileText} title="Paste Job Description" description="Add the target job description. Our AI maps your profile against real requirements." />
              <StepCard step={3} icon={BrainCircuit} title="AI Deep Analysis" description="We run ATS simulation, semantic matching, and generate a personalized career intelligence report." />
              <StepCard step={4} icon={TrendingUp} title="Improve & Apply" description="Follow AI recommendations, fix your resume, and apply with confidence." />
            </div>
          </div>
        </section>

        {/* FOOTER CTA */}
        <section className={styles.footerCta}>
          <div className={styles.sectionInner}>
            <motion.div
              className={styles.ctaBanner}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <BrainCircuit size={48} className={styles.ctaBannerIcon} />
              <h2 className={styles.ctaBannerTitle}>Ready to supercharge your career?</h2>
              <p className={styles.ctaBannerSub}>Join 10,000+ professionals who've unlocked their next opportunity.</p>
              <button className={`btn-primary ${styles.ctaBannerBtn}`} onClick={() => navigate('/analyze')}>
                Start Free Analysis <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className={styles.footer}>
          <div className={styles.sectionInner}>
            <div className={styles.footerRow}>
              <div className={styles.footerBrand}>
                <BrainCircuit size={22} style={{ color: 'var(--primary)' }} />
                <span>AI Resume Analyzer</span>
              </div>
              <div className={styles.footerLinks}>
                <a href="#features">Features</a>
                <a href="#how-it-works">How it Works</a>
                <span onClick={() => navigate('/analyze')} style={{ cursor: 'pointer' }}>Analyze</span>
                <span onClick={() => navigate('/history')} style={{ cursor: 'pointer' }}>History</span>
              </div>
              <div className={styles.footerCopy}>© 2026 AI Resume Analyzer. Built with ♥ &amp; AI.</div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
