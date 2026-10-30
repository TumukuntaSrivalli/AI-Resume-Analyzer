import React, { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Lock, Sparkles } from 'lucide-react';
import BrandLogo from '../BrandLogo';
import ThemeToggle from '../ThemeToggle';
import AuthVisualBackground from './AuthVisualBackground';
import styles from './AuthLayout.module.css';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  tagline?: string;
  wide?: boolean;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
  tagline = 'CareerPath AI Platform',
  wide = false
}) => {
  return (
    <div className={styles.authPage}>
      {/* 360-degree rotating 3D career visuals background */}
      <AuthVisualBackground />

      {/* Top Navbar */}
      <header className={styles.authNav}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <BrandLogo />
        </Link>
        <div className={styles.navRightActions}>
          <Link to="/" className={styles.authNavBack}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content Form Card */}
      <main className={styles.mainContent}>
        <div className={`${styles.formCardContainer} ${wide ? styles.formCardContainerWide : ''}`}>
          <div className={styles.formCardHeader}>
            <div className={styles.formTagline}>
              <Sparkles size={12} />
              {tagline}
            </div>
            <h1 className={styles.formTitle}>{title}</h1>
            <p className={styles.formSubtitle}>{subtitle}</p>
          </div>

          {children}

          <div className={styles.footerTrust}>
            <div className={styles.footerTrustItem}>
              <ShieldCheck size={13} color="var(--lime)" />
              <span>FIPS PBKDF2 Encrypted</span>
            </div>
            <div className={styles.footerTrustItem}>
              <Lock size={13} color="var(--lime)" />
              <span>Zero-Plaintext Policy</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
