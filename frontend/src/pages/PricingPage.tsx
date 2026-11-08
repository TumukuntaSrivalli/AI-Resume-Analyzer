import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Sparkles, ArrowRight, ShieldCheck, Zap, Lock } from 'lucide-react';
import Navbar from '../components/Navbar';
import PaymentGatewayModal from '../components/PaymentGatewayModal';
import CampusInquiryModal from '../components/CampusInquiryModal';
import { useAuth } from '../context/AuthContext';
import styles from './LandingPage.module.css';

export const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  // Modals state
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isCampusModalOpen, setIsCampusModalOpen] = useState(false);
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState('Pro Career Builder');
  const [paymentNotice, setPaymentNotice] = useState<string | null>(null);

  const handleProClick = () => {
    setSelectedPlanForPayment('Pro Career Builder');
    setPaymentNotice(null);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = () => {
    // Only after verified payment does the Pro application open!
    navigate('/dashboard');
  };

  const handleModalClose = () => {
    setIsPaymentModalOpen(false);
    if (!user?.is_pro) {
      setPaymentNotice('Payment was not completed. Pro features remain locked until checkout is finished.');
    }
  };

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
      ctaText: isAuthenticated ? 'Explore Free Tier' : 'Start for Free',
      ctaAction: () => navigate(isAuthenticated ? '/dashboard' : '/signup')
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
      ctaAction: () => handleProClick()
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
      ctaAction: () => setIsCampusModalOpen(true)
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 16px 80px' }}>
        {/* Notice Banner if user cancelled without paying */}
        {paymentNotice && (
          <div
            style={{
              maxWidth: '680px',
              margin: '0 auto 28px',
              padding: '12px 16px',
              borderRadius: '12px',
              background: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#f87171',
              fontSize: '0.86rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '240px', flex: 1 }}>
              <Lock size={16} style={{ flexShrink: 0 }} />
              <span>{paymentNotice}</span>
            </div>
            <button
              onClick={handleProClick}
              style={{
                background: 'var(--lime)',
                color: '#0d1117',
                border: 'none',
                padding: '8px 14px',
                borderRadius: '6px',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                minHeight: '38px'
              }}
            >
              Pay & Unlock Now
            </button>
          </div>
        )}

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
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
              marginBottom: '14px'
            }}
          >
            <Sparkles size={13} />
            <span>Transparent Pricing</span>
          </div>
          <h1
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: 'var(--text-primary)',
              marginBottom: '12px'
            }}
          >
            Simple, honest plans for your career journey.
          </h1>
          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--text-secondary)',
              maxWidth: '620px',
              margin: '0 auto',
              lineHeight: 1.55
            }}
          >
            Choose the plan that fits your ambition. Pro access unlocks immediately through our secure payment gateway.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '20px',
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
                padding: '30px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                boxShadow: tier.highlighted ? '0 16px 48px rgba(215, 250, 117, 0.15)' : 'var(--shadow-md)',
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
            <span>256-Bit SSL Payment Protection</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--lime)" />
            <span>Instant Pro Account Activation</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Check size={18} color="var(--lime)" />
            <span>14-Day Money-Back Guarantee</span>
          </div>
        </div>
      </main>

      {/* Payment Gateway Modal */}
      <PaymentGatewayModal
        isOpen={isPaymentModalOpen}
        onClose={handleModalClose}
        onSuccess={handlePaymentSuccess}
        defaultPlan={selectedPlanForPayment}
      />

      {/* Campus / Enterprise Inquiry Modal */}
      <CampusInquiryModal
        isOpen={isCampusModalOpen}
        onClose={() => setIsCampusModalOpen(false)}
      />

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerBottom}>
          <p>© 2026 CareerPath AI &bull; Transparent, Secure AI Career Navigation</p>
        </div>
      </footer>
    </div>
  );
};

export default PricingPage;
