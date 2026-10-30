import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  FileText, 
  Compass, 
  MapPin, 
  ArrowRight, 
  GraduationCap, 
  Layers, 
  Code2, 
  LayoutDashboard 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AuthLayout from '../../components/auth/AuthLayout';
import styles from './WelcomePage.module.css';

export const WelcomePage: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();

  const stateProfile = (location.state as any)?.profile;
  const onboardingData = user?.onboarding_data || stateProfile || {};

  const displayName = user?.full_name || stateProfile?.full_name || 'Innovator';
  const targetRole = onboardingData.target_role || 'Full-Stack Developer';
  const education = onboardingData.education_level || "Bachelor's Degree";
  const college = onboardingData.college || 'Higher Education';
  const gradYear = onboardingData.grad_year || 2025;
  const skills: string[] = onboardingData.skills || ['React', 'TypeScript', 'Python'];
  const careerInterests: string[] = onboardingData.career_interests || ['Full-Stack Developer', 'AI/ML Engineer'];

  return (
    <AuthLayout
      title=""
      subtitle=""
      tagline="Profile Ready"
      wide
    >
      <div className={styles.welcomeContainer}>
        {/* Celebration Header */}
        <div className={styles.celebrationBadge}>
          <Sparkles size={16} />
          <span>Profile Activated • Welcome Aboard</span>
        </div>

        <h1 className={styles.welcomeHeading}>
          Welcome to CareerPath AI,{' '}
          <span className={styles.userNameGradient}>{displayName}</span>!
        </h1>

        <p className={styles.welcomeSubtext}>
          Your intelligent career twin is now active. Your skills and ambitions are calibrated to real-time tech benchmarks.
        </p>

        {/* User Profile Summary Card */}
        <div className={styles.profileSummaryCard}>
          <div className={styles.summaryHeader}>
            <div className={styles.userIdentity}>
              <div className={styles.avatarCircle}>
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className={styles.userName}>{displayName}</div>
                <div className={styles.targetRoleBadge}>
                  Target: {targetRole}
                </div>
              </div>
            </div>

            <Link
              to="/dashboard"
              className={styles.actionCardCta}
              style={{ fontSize: '0.84rem' }}
            >
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </Link>
          </div>

          <div className={styles.summaryMetaGrid}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Academic Background</span>
              <div className={styles.metaValue}>
                <GraduationCap size={16} color="var(--lime)" />
                <span>{education} ({gradYear})</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{college}</span>
            </div>

            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Career Focus Tracks</span>
              <div className={styles.tagPills}>
                {careerInterests.map((interest) => (
                  <span key={interest} className={styles.tagPill}>
                    <Layers size={11} style={{ display: 'inline', marginRight: 4 }} />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Current Verified Skills</span>
            <div className={styles.tagPills}>
              {skills.map((skill) => (
                <span key={skill} className={styles.tagPill} style={{ borderColor: 'var(--lime-border)' }}>
                  <Code2 size={11} style={{ display: 'inline', marginRight: 4 }} />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Core Action Cards */}
        <div className={styles.actionCardsGrid}>
          {/* Action 1: Analyze My Resume */}
          <Link to="/analyze" className={styles.actionCard}>
            <div>
              <div className={styles.actionIconBox}>
                <FileText size={22} />
              </div>
              <div className={styles.actionCardTitle}>1. Analyze My Resume</div>
              <div className={styles.actionCardDesc}>
                Upload your existing resume to get an instant ATS audit, rubric score, and keyword alignment.
              </div>
            </div>
            <div className={styles.actionCardCta}>
              <span>Start Analysis</span>
              <ArrowRight size={14} />
            </div>
          </Link>

          {/* Action 2: Explore Career Paths */}
          <Link to="/careers" className={styles.actionCard}>
            <div>
              <div className={styles.actionIconBox}>
                <Compass size={22} />
              </div>
              <div className={styles.actionCardTitle}>2. Explore Career Paths</div>
              <div className={styles.actionCardDesc}>
                Browse in-depth industry expectations, salary benchmarks, and demand trends for target roles.
              </div>
            </div>
            <div className={styles.actionCardCta}>
              <span>Explore Roles</span>
              <ArrowRight size={14} />
            </div>
          </Link>

          {/* Action 3: Build My Learning Roadmap */}
          <Link to="/roadmap" className={styles.actionCard}>
            <div>
              <div className={styles.actionIconBox}>
                <MapPin size={22} />
              </div>
              <div className={styles.actionCardTitle}>3. Build Learning Roadmap</div>
              <div className={styles.actionCardDesc}>
                Follow interactive milestone roadmaps with curated practice projects to bridge your skill gaps.
              </div>
            </div>
            <div className={styles.actionCardCta}>
              <span>View Roadmap</span>
              <ArrowRight size={14} />
            </div>
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default WelcomePage;

