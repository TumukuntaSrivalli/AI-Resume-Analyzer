import React, { useEffect, useState, useMemo } from 'react';
import { 
  Laptop, 
  Code, 
  TrendingUp, 
  GraduationCap, 
  Cpu, 
  FileText, 
  Award, 
  Compass, 
  Sparkles 
} from 'lucide-react';
import styles from './AuthVisualBackground.module.css';

interface CareerCardData {
  title: string;
  category: string;
  description: string;
  stat: string;
  indicator: string;
  icon: React.ReactNode;
  illustration: React.ReactNode;
}

export const AuthVisualBackground: React.FC = () => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // 8 High-fidelity, self-contained SVG career illustrations (100% reliable, zero broken images)
  const cards: CareerCardData[] = useMemo(() => [
    {
      title: 'Software Engineering',
      category: 'Developer Workstation',
      description: 'Building modern responsive architectures with TypeScript, React, and Python.',
      stat: '98% Placement Rate',
      indicator: 'High Demand',
      icon: <Code size={13} />,
      illustration: (
        <svg viewBox="0 0 260 140" fill="none" className={styles.cardImg}>
          <rect width="260" height="140" fill="#141E19" />
          <rect width="260" height="24" fill="#1B2822" />
          <circle cx="16" cy="12" r="3.5" fill="#EF4444" />
          <circle cx="28" cy="12" r="3.5" fill="#F59E0B" />
          <circle cx="38" cy="12" r="3.5" fill="#10B981" />
          <text x="54" y="15" fill="#9EAAA2" fontSize="9" fontFamily="monospace">career_engine.tsx</text>
          <text x="18" y="48" fill="#D7FA75" fontSize="10" fontFamily="monospace">const <tspan fill="#60A5FA">engineer</tspan> = &#123;</text>
          <text x="32" y="66" fill="#E7EEE8" fontSize="10" fontFamily="monospace">role: <tspan fill="#FDE047">"Full-Stack Dev"</tspan>,</text>
          <text x="32" y="84" fill="#E7EEE8" fontSize="10" fontFamily="monospace">skills: [<tspan fill="#F472B6">"React"</tspan>, <tspan fill="#34D399">"Python"</tspan>],</text>
          <text x="32" y="102" fill="#E7EEE8" fontSize="10" fontFamily="monospace">atsMatch: <tspan fill="#D7FA75">98%</tspan></text>
          <text x="18" y="120" fill="#D7FA75" fontSize="10" fontFamily="monospace">&#125;;</text>
          <rect x="210" y="44" width="34" height="34" rx="8" fill="#1D2C24" stroke="#D7FA75" strokeWidth="1.2" />
          <text x="219" y="65" fill="#D7FA75" fontSize="12" fontWeight="bold">&lt;/&gt;</text>
        </svg>
      )
    },
    {
      title: 'Student Learning Hub',
      category: 'Campus to Corporate',
      description: 'Undergraduates mastering algorithmic problem solving and practical projects.',
      stat: '25,000+ Students',
      indicator: 'Peer Community',
      icon: <Laptop size={13} />,
      illustration: (
        <svg viewBox="0 0 260 140" fill="none" className={styles.cardImg}>
          <rect width="260" height="140" fill="#16221C" />
          {/* Laptop body */}
          <rect x="52" y="28" width="156" height="84" rx="6" fill="#1E2E25" stroke="#2B3F33" strokeWidth="2" />
          <rect x="60" y="36" width="140" height="68" rx="3" fill="#101914" />
          {/* Chart on screen */}
          <path d="M72 84 L102 62 L132 72 L162 48 L188 56" stroke="#D7FA75" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="162" cy="48" r="4.5" fill="#D7FA75" />
          {/* Laptop keyboard shelf */}
          <rect x="38" y="112" width="184" height="8" rx="2" fill="#283A2F" />
          {/* Floating badge */}
          <rect x="18" y="20" width="62" height="18" rx="9" fill="#18251E" stroke="#D7FA75" strokeWidth="1" />
          <text x="26" y="32" fill="#D7FA75" fontSize="8" fontWeight="bold">Algorithms</text>
        </svg>
      )
    },
    {
      title: '1-on-1 Career Mentoring',
      category: 'Growth & Guidance',
      description: 'Personalized industry guidance to navigate senior transitions and interviews.',
      stat: '4.9/5 Mentor Rating',
      indicator: 'Verified Leaders',
      icon: <TrendingUp size={13} />,
      illustration: (
        <svg viewBox="0 0 260 140" fill="none" className={styles.cardImg}>
          <rect width="260" height="140" fill="#15201A" />
          {/* Exponential growth curve */}
          <path d="M25 115 Q95 110 135 68 T235 25" stroke="#D7FA75" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Gradient area under curve */}
          <path d="M25 115 Q95 110 135 68 T235 25 L235 140 L25 140 Z" fill="rgba(215, 250, 117, 0.08)" />
          {/* Milestone points */}
          <circle cx="25" cy="115" r="5" fill="#1F2D25" stroke="#D7FA75" strokeWidth="2" />
          <circle cx="135" cy="68" r="5" fill="#1F2D25" stroke="#D7FA75" strokeWidth="2" />
          <circle cx="235" cy="25" r="6" fill="#D7FA75" />
          <text x="32" y="108" fill="#9EAAA2" fontSize="8">Associate</text>
          <text x="142" y="62" fill="#9EAAA2" fontSize="8">Senior</text>
          <text x="175" y="20" fill="#D7FA75" fontSize="9" fontWeight="bold">Tech Lead ★</text>
        </svg>
      )
    },
    {
      title: 'Degree & Certifications',
      category: 'Academic Milestone',
      description: 'Accredited university programs paired with hands-on technical internships.',
      stat: 'Top 100 Colleges',
      indicator: 'Accredited',
      icon: <GraduationCap size={13} />,
      illustration: (
        <svg viewBox="0 0 260 140" fill="none" className={styles.cardImg}>
          <rect width="260" height="140" fill="#17231D" />
          {/* Diploma document */}
          <rect x="70" y="20" width="120" height="98" rx="5" fill="#1E2C24" stroke="#2B3E33" strokeWidth="1.5" />
          <line x1="88" y1="40" x2="172" y2="40" stroke="#D7FA75" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="88" y1="54" x2="152" y2="54" stroke="#9EAAA2" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="88" y1="68" x2="162" y2="68" stroke="#9EAAA2" strokeWidth="1.5" strokeLinecap="round" />
          {/* Wax seal with ribbons */}
          <circle cx="130" cy="94" r="13" fill="#D7FA75" />
          <polygon points="126,104 122,120 128,116 134,120 130,104" fill="#A3E635" />
          <polygon points="130,104 126,120 132,116 138,120 134,104" fill="#84CC16" opacity="0.8" />
          {/* Graduation cap */}
          <polygon points="36,46 16,38 36,30 56,38" fill="#D7FA75" />
          <rect x="30" y="42" width="12" height="6" rx="2" fill="#A3E635" />
        </svg>
      )
    },
    {
      title: 'AI & Machine Learning',
      category: 'Intelligent Career Engine',
      description: 'Deep neural embeddings matching candidate profiles with market demand.',
      stat: '95% ATS Compatibility',
      indicator: 'AI-Powered',
      icon: <Cpu size={13} />,
      illustration: (
        <svg viewBox="0 0 260 140" fill="none" className={styles.cardImg}>
          <rect width="260" height="140" fill="#141E19" />
          {/* Neural Synapses */}
          <line x1="45" y1="40" x2="125" y2="30" stroke="#D7FA75" strokeWidth="1.2" opacity="0.45" />
          <line x1="45" y1="40" x2="125" y2="70" stroke="#D7FA75" strokeWidth="1" opacity="0.3" />
          <line x1="45" y1="70" x2="125" y2="30" stroke="#D7FA75" strokeWidth="1" opacity="0.3" />
          <line x1="45" y1="70" x2="125" y2="70" stroke="#D7FA75" strokeWidth="2" opacity="0.85" />
          <line x1="45" y1="70" x2="125" y2="110" stroke="#D7FA75" strokeWidth="1" opacity="0.3" />
          <line x1="45" y1="100" x2="125" y2="70" stroke="#D7FA75" strokeWidth="1" opacity="0.3" />
          <line x1="45" y1="100" x2="125" y2="110" stroke="#D7FA75" strokeWidth="1.2" opacity="0.5" />
          {/* Hidden to Output */}
          <line x1="125" y1="30" x2="205" y2="55" stroke="#D7FA75" strokeWidth="1.5" opacity="0.6" />
          <line x1="125" y1="70" x2="205" y2="55" stroke="#D7FA75" strokeWidth="2.2" opacity="0.9" />
          <line x1="125" y1="70" x2="205" y2="85" stroke="#D7FA75" strokeWidth="1.5" opacity="0.5" />
          <line x1="125" y1="110" x2="205" y2="85" stroke="#D7FA75" strokeWidth="2" opacity="0.75" />
          {/* Layer 1 Nodes */}
          <circle cx="45" cy="40" r="6" fill="#1E2E25" stroke="#D7FA75" strokeWidth="1.5" />
          <circle cx="45" cy="70" r="6" fill="#1E2E25" stroke="#D7FA75" strokeWidth="1.5" />
          <circle cx="45" cy="100" r="6" fill="#1E2E25" stroke="#D7FA75" strokeWidth="1.5" />
          {/* Layer 2 Nodes */}
          <circle cx="125" cy="30" r="7.5" fill="#D7FA75" />
          <circle cx="125" cy="70" r="7.5" fill="#D7FA75" />
          <circle cx="125" cy="110" r="7.5" fill="#D7FA75" />
          {/* Layer 3 Output Nodes */}
          <circle cx="205" cy="55" r="8" fill="#1E2E25" stroke="#D7FA75" strokeWidth="2" />
          <circle cx="205" cy="85" r="8" fill="#1E2E25" stroke="#D7FA75" strokeWidth="2" />
          {/* Badge */}
          <rect x="150" y="14" width="94" height="20" rx="10" fill="#192820" stroke="#D7FA75" strokeWidth="1" />
          <text x="160" y="27" fill="#D7FA75" fontSize="8" fontWeight="bold">AI Engine • 96%</text>
        </svg>
      )
    },
    {
      title: 'Resume & Profile Audit',
      category: 'ATS Optimization',
      description: 'Rubric-based scoring analyzing keywords, quantify metrics, and clarity.',
      stat: '3.4x Interview Calls',
      indicator: 'Proven Impact',
      icon: <FileText size={13} />,
      illustration: (
        <svg viewBox="0 0 260 140" fill="none" className={styles.cardImg}>
          <rect width="260" height="140" fill="#16211B" />
          {/* Resume Sheet */}
          <rect x="72" y="16" width="116" height="108" rx="5" fill="#1E2C24" stroke="#2C3F33" strokeWidth="1.5" />
          <rect x="86" y="28" width="50" height="6" rx="3" fill="#D7FA75" />
          <line x1="86" y1="44" x2="166" y2="44" stroke="#9EAAA2" strokeWidth="2" strokeLinecap="round" />
          <line x1="86" y1="54" x2="156" y2="54" stroke="#9EAAA2" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="86" y1="64" x2="146" y2="64" stroke="#9EAAA2" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="86" y1="78" x2="166" y2="78" stroke="#9EAAA2" strokeWidth="2" strokeLinecap="round" />
          <line x1="86" y1="88" x2="152" y2="88" stroke="#9EAAA2" strokeWidth="1.5" strokeLinecap="round" />
          {/* Horizontal Laser Scanning Beam */}
          <line x1="62" y1="64" x2="198" y2="64" stroke="#D7FA75" strokeWidth="2.5" />
          <rect x="62" y="54" width="136" height="20" fill="rgba(215, 250, 117, 0.12)" />
          {/* ATS Score Tag */}
          <rect x="142" y="98" width="60" height="20" rx="10" fill="#111B15" stroke="#D7FA75" strokeWidth="1.5" />
          <text x="150" y="112" fill="#D7FA75" fontSize="9" fontWeight="bold">ATS 95%</text>
        </svg>
      )
    },
    {
      title: 'Skill Development Tree',
      category: 'Targeted Roadmaps',
      description: 'Step-by-step milestones spanning system design, DevOps, and cloud.',
      stat: '120+ Curated Skills',
      indicator: 'Verified Badges',
      icon: <Award size={13} />,
      illustration: (
        <svg viewBox="0 0 260 140" fill="none" className={styles.cardImg}>
          <rect width="260" height="140" fill="#16211B" />
          {/* Root node */}
          <rect x="105" y="18" width="50" height="22" rx="6" fill="#1F2D25" stroke="#D7FA75" strokeWidth="1.5" />
          <text x="117" y="32" fill="#D7FA75" fontSize="9" fontWeight="bold">Core</text>
          {/* Branches */}
          <path d="M130 40 L80 65 M130 40 L180 65" stroke="#D7FA75" strokeWidth="1.5" opacity="0.6" />
          {/* Level 2 nodes */}
          <rect x="55" y="65" width="50" height="20" rx="5" fill="#1F2D25" stroke="#9EAAA2" strokeWidth="1" />
          <text x="64" y="78" fill="#E7EEE8" fontSize="8">Frontend</text>
          <rect x="155" y="65" width="50" height="20" rx="5" fill="#1F2D25" stroke="#9EAAA2" strokeWidth="1" />
          <text x="166" y="78" fill="#E7EEE8" fontSize="8">Backend</text>
          {/* Level 3 branches */}
          <path d="M80 85 L50 108 M80 85 L105 108 M180 85 L155 108 M180 85 L205 108" stroke="#D7FA75" strokeWidth="1.2" opacity="0.4" />
          {/* Level 3 verified badges */}
          <circle cx="50" cy="108" r="8" fill="#D7FA75" />
          <text x="46" y="111" fill="#121915" fontSize="8" fontWeight="bold">✓</text>
          <circle cx="105" cy="108" r="8" fill="#D7FA75" />
          <text x="101" y="111" fill="#121915" fontSize="8" fontWeight="bold">✓</text>
          <circle cx="155" cy="108" r="8" fill="#D7FA75" />
          <text x="151" y="111" fill="#121915" fontSize="8" fontWeight="bold">✓</text>
          <circle cx="205" cy="108" r="8" fill="#D7FA75" />
          <text x="201" y="111" fill="#121915" fontSize="8" fontWeight="bold">✓</text>
        </svg>
      )
    },
    {
      title: 'Career Exploration',
      category: 'Global Opportunities',
      description: 'Discovering high-growth career tracks aligned with personal strengths.',
      stat: '500+ Tech Roles',
      indicator: 'Global Reach',
      icon: <Compass size={13} />,
      illustration: (
        <svg viewBox="0 0 260 140" fill="none" className={styles.cardImg}>
          <rect width="260" height="140" fill="#141E19" />
          {/* 3D Global grid */}
          <circle cx="130" cy="70" r="48" fill="#192520" stroke="#2B3D32" strokeWidth="1.5" />
          <ellipse cx="130" cy="70" rx="48" ry="18" stroke="#D7FA75" strokeWidth="1" opacity="0.45" />
          <ellipse cx="130" cy="70" rx="20" ry="48" stroke="#D7FA75" strokeWidth="1" opacity="0.35" />
          <line x1="82" y1="70" x2="178" y2="70" stroke="#D7FA75" strokeWidth="1" opacity="0.35" />
          {/* Tech hubs nodes */}
          <circle cx="110" cy="55" r="4" fill="#D7FA75" />
          <circle cx="110" cy="55" r="8" stroke="#D7FA75" strokeWidth="1" opacity="0.5" />
          <circle cx="145" cy="62" r="4" fill="#D7FA75" />
          <circle cx="145" cy="62" r="8" stroke="#D7FA75" strokeWidth="1" opacity="0.5" />
          <circle cx="160" cy="80" r="3.5" fill="#D7FA75" />
          {/* Guiding star */}
          <polygon points="130,12 133,18 139,18 134,22 136,28 130,24 124,28 126,22 121,18 127,18" fill="#D7FA75" />
        </svg>
      )
    }
  ], []);

  // Subtle mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 12;
      const y = (e.clientY / innerHeight - 0.5) * 10;
      setMouseOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const totalCards = cards.length;
  // Radius of the 3D cylinder
  const radius = 460;

  return (
    <div className={styles.bgWrapper} aria-hidden="true">
      {/* Dynamic ambient backdrop */}
      <div className={styles.radialBackdrop} />

      {/* Floating particles */}
      <div className={styles.particlesLayer}>
        {Array.from({ length: 14 }).map((_, idx) => (
          <div
            key={idx}
            className={styles.floatingParticle}
            style={{
              left: `${(idx * 7) % 100}%`,
              width: `${4 + (idx % 4) * 2}px`,
              height: `${4 + (idx % 4) * 2}px`,
              animationDelay: `${idx * 0.9}s`,
              animationDuration: `${12 + (idx % 6) * 3}s`
            }}
          />
        ))}
      </div>

      {/* 3D Scene */}
      <div 
        className={styles.scene3D}
        style={{
          transform: `rotateY(${mouseOffset.x}deg) rotateX(${-mouseOffset.y}deg)`
        }}
      >
        {/* Core Career Holographic Center */}
        <div className={styles.coreHologram}>
          <div className={styles.coreRingOuter} />
          <div className={styles.coreRingInner} />
          <Sparkles size={28} color="var(--lime)" style={{ marginBottom: 6 }} />
          <span className={styles.coreBrandTitle}>CareerPath</span>
          <span className={styles.coreBrandSub}>Intelligence 360°</span>
        </div>

        {/* 360-Degree Continuous Rotating 3D Cylinder */}
        <div className={styles.carousel360}>
          {cards.map((card, index) => {
            const angle = (index * 360) / totalCards;
            return (
              <div
                key={card.title}
                className={styles.careerCard3D}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`
                }}
              >
                <div className={styles.cardHeaderImg}>
                  {card.illustration}
                  <div className={styles.cardGradientOverlay} />
                  <div className={styles.cardCategoryBadge}>
                    {card.icon}
                    <span>{card.category}</span>
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <div>
                    <h4 className={styles.cardTitle}>{card.title}</h4>
                    <p className={styles.cardDesc}>{card.description}</p>
                  </div>
                  <div className={styles.cardFooter}>
                    <span className={styles.cardStat}>{card.stat}</span>
                    <span className={styles.cardIndicator}>{card.indicator}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contrast Veil ensuring form inputs & text in foreground remain 100% crisp and readable */}
      <div className={styles.contrastMask} />
    </div>
  );
};

export default AuthVisualBackground;
