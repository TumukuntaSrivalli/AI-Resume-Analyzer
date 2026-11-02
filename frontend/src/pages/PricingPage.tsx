import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import styles from './LandingPage.module.css';

export const PricingPage: React.FC = () => {
  const navigate = useNavigate();

  const tiers = [
    {
      name: 'Free Starter',
      subtitle: 'For students and self-learners exploring career paths',
      price: '$0',
      period: 'forever free',
      highlighted: false,
      badge: 'Community',
      features: [
        'Up to 5 resume analyses per month',
        'Full rubric score breakdown (100 pts)',
        'Access to all 9 career exploration paths',
        'Basic interview practice questions',
        'Privacy first: zero plaintext retention'
      ],
      ctaText: 'Start for Free',
      ctaAction: () => navigate('/signup')
    },
    {
      name: 'Pro Career Builder',
      subtitle: 'For active job seekers targeting tier-1 tech offers',
      price: '$12',
      period: 'per month',
      highlighted: true,
      badge: 'Most Popular',
      features: [
        'Unlimited resume analyses & uploads',
        'AI bullet point rewriting with STAR metrics',
        'Full interactive skill tree & verification proofs',
        'Full learning roadmaps with project milestones',
        'Unlimited AI mock interview sessions with grading',
        'Export tailored resumes in PDF & Word formats'
      ],
      ctaText: 'Get Pro Access',
      ctaAction: () => navigate('/signup')
    },
    {
      name: 'Campus / Enterprise',
      subtitle: 'For universities, coding bootcamps & placement cells',
      price: 'Custom',
      period: 'tailored per institution',
      highlighted: false,
      badge: 'Institutions',
      features: [
        'Cohort-wide student performance dashboards',
        'Custom rubric weights matching hiring partners',
        'Bulk resume batch analysis & benchmark tracking',
        'Dedicated success manager & SLA support',
        'API access for campus placement portals'
      ],
      ctaText: 'Contact Campus Team',
      ctaAction: () => {
        window.location.href = 'mailto:support@careerpathai.local?subject=Campus%20Inquiry';
      }
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px 100px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '100px',
              background: 'var(--lime-subtle)',
              border: '1px solid var(--lime-border)',
              color: 'var(--lime)',
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '16px'
            }}
          >
            <Sparkles size={13} />
            <span>Transparent Pricing</span>
          </div>
          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: 'var(--text-primary)',
              marginBottom: '14px'
            }}
          >
            Simple, honest plans for your career journey.
          </h1>
          <p
            style={{
              fontSize: '1rem',
              color: 'var(--text-secondary)',
              maxWidth: '620px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Choose the plan that fits your ambition. No hidden fees, no lock-ins. Upgrade or cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
            alignItems: 'stretch'
          }}
        >
          {tiers.map((tier) => (
            <div
              key={tier.name}
              style={{
                background: 'var(--card-bg)',
                border: tier.highlighted ? '2px solid var(--lime)' : '1px solid var(--border-color)',
                borderRadius: '20px',
                padding: '36px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                boxShadow: tier.highlighted ? '0 16px 48px rgba(215, 250, 117, 0.15)' : 'var(--shadow-md)',
                transform: tier.highlighted ? 'scale(1.02)' : 'none',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '100px',
                      background: tier.highlighted ? 'var(--lime-subtle)' : 'var(--bg-subtle)',
                      color: tier.highlighted ? 'var(--lime)' : 'var(--text-secondary)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    {tier.badge}
                  </span>
                  {tier.highlighted && <Zap size={18} color="var(--lime)" />}
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  {tier.name}
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45, minHeight: '38px', marginBottom: '24px' }}>
                  {tier.subtitle}
                </p>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '28px' }}>
                  <span style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
                    {tier.price}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    / {tier.period}
                  </span>
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px', marginBottom: '28px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)', display: 'block', marginBottom: '12px' }}>
                    What's included:
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {tier.features.map((feat) => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <Check size={16} color="var(--lime)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={tier.highlighted ? 'btn-primary' : 'btn-secondary'}
                style={{
                  width: '100%',
                  padding: '13px',
                  borderRadius: '12px',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}
                onClick={tier.ctaAction}
              >
                <span>{tier.ctaText}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Security & Guarantee Trust Row */}
        <div
          style={{
            marginTop: '60px',
            padding: '24px',
            borderRadius: '16px',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            flexWrap: 'wrap',
            fontSize: '0.82rem',
            color: 'var(--text-secondary)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={18} color="var(--lime)" />
            <span>FIPS PBKDF2 Password Hashing</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--lime)" />
            <span>Transparent Rubric Scoring</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Check size={18} color="var(--lime)" />
            <span>Cancel Any Time</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerBottom} style={{ borderTop: '1px solid var(--border-color)' }}>
          <div>© {new Date().getFullYear()} CareerPath AI. All rights reserved.</div>
          <div>Honest AI Career Guidance • Zero Fabricated Claims</div>
        </div>
      </footer>
    </div>
  );
};

export default PricingPage;

