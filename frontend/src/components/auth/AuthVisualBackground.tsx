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
  imageUrl: string;
}

export const AuthVisualBackground: React.FC = () => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // 8 Curated thematic career & education visual cards
  const cards: CareerCardData[] = useMemo(() => [
    {
      title: 'Software Engineering',
      category: 'Developer Workstation',
      description: 'Building modern responsive architectures with TypeScript, React, and Python.',
      stat: '98% Placement Rate',
      indicator: 'High Demand',
      icon: <Code size={13} />,
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Student Learning Hub',
      category: 'Campus to Corporate',
      description: 'Undergraduates mastering algorithmic problem solving and practical projects.',
      stat: '25,000+ Students',
      indicator: 'Peer Community',
      icon: <Laptop size={13} />,
      imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: '1-on-1 Career Mentoring',
      category: 'Growth & Guidance',
      description: 'Personalized industry guidance to navigate senior transitions and interviews.',
      stat: '4.9/5 Mentor Rating',
      indicator: 'Verified Leaders',
      icon: <TrendingUp size={13} />,
      imageUrl: 'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Degree & Certifications',
      category: 'Academic Milestone',
      description: 'Accredited university programs paired with hands-on technical internships.',
      stat: 'Top 100 Colleges',
      indicator: 'Accredited',
      icon: <GraduationCap size={13} />,
      imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'AI & Machine Learning',
      category: 'Intelligent Career Engine',
      description: 'Deep neural embeddings matching candidate profiles with market demand.',
      stat: '95% ATS Compatibility',
      indicator: 'AI-Powered',
      icon: <Cpu size={13} />,
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Resume & Profile Audit',
      category: 'ATS Optimization',
      description: 'Rubric-based scoring analyzing keywords, quantify metrics, and clarity.',
      stat: '3.4x Interview Calls',
      indicator: 'Proven Impact',
      icon: <FileText size={13} />,
      imageUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Skill Development Tree',
      category: 'Targeted Roadmaps',
      description: 'Step-by-step milestones spanning system design, DevOps, and cloud.',
      stat: '120+ Curated Skills',
      indicator: 'Verified Badges',
      icon: <Award size={13} />,
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Career Exploration',
      category: 'Global Opportunities',
      description: 'Discovering high-growth career tracks aligned with personal strengths.',
      stat: '500+ Tech Roles',
      indicator: 'Global Reach',
      icon: <Compass size={13} />,
      imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80'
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
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className={styles.cardImg}
                    loading="lazy"
                  />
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

