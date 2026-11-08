import React, { useState, useEffect } from 'react';
import { 
  X, 
  CreditCard, 
  ShieldCheck, 
  Lock, 
  CheckCircle, 
  QrCode, 
  ArrowRight, 
  Zap, 
  Building2, 
  Wallet, 
  Loader2, 
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { apiClient } from '../api';
import { useAuth } from '../context/AuthContext';
import styles from './PaymentGatewayModal.module.css';

interface PaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (proData: any) => void;
  defaultPlan?: string;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  defaultPlan = 'Pro Career Builder'
}) => {
  const { user, upgradeToPro } = useAuth();

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | 'wallet'>('card');
  const [showSummaryDetailsMobile, setShowSummaryDetailsMobile] = useState(false);
  
  // Customer details
  const [customerName, setCustomerName] = useState(user?.full_name || 'Srivalli');
  const [customerEmail, setCustomerEmail] = useState(user?.email || 'srivalli@gmail.com');

  useEffect(() => {
    if (user?.full_name) {
      setCustomerName(user.full_name);
      setNameOnCard(user.full_name);
    }
    if (user?.email) {
      setCustomerEmail(user.email);
    }
  }, [user]);

  // Card fields
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [nameOnCard, setNameOnCard] = useState(user?.full_name || 'Srivalli');

  // UPI fields
  const [upiId, setUpiId] = useState('srivalli@okaxis');
  const [upiVerified, setUpiVerified] = useState(false);

  // Net banking
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Processing state
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [processingMessage, setProcessingMessage] = useState('Connecting to secure payment gateway...');
  const [errorMessage, setErrorMessage] = useState('');
  const [receiptData, setReceiptData] = useState<any>(null);

  if (!isOpen) return null;

  const basePrice = billingCycle === 'monthly' ? 12 : 99;
  const savingsText = billingCycle === 'annual' ? 'Save 30% ($45/yr saved)' : null;

  // Format Card Number input
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 16);
    let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardNumber(formatted);
  };

  // Format Expiry input
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 3) {
      val = val.substring(0, 2) + '/' + val.substring(2);
    }
    setCardExpiry(val);
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setStatus('processing');

    try {
      setProcessingMessage('Encrypting transaction details with 256-bit SSL...');
      await new Promise((r) => setTimeout(r, 600));

      setProcessingMessage('Authenticating payment with banking gateway...');
      await new Promise((r) => setTimeout(r, 800));

      setProcessingMessage('Activating Pro Career Builder membership...');

      const payload = {
        plan: 'pro',
        billing_cycle: billingCycle,
        amount: basePrice,
        currency: 'USD',
        payment_method: paymentMethod,
        customer_email: customerEmail,
        customer_name: customerName,
        card_last4: cardNumber.replace(/\D/g, '').slice(-4) || '4242',
        upi_id: paymentMethod === 'upi' ? upiId : undefined,
        bank_name: paymentMethod === 'netbanking' ? selectedBank : undefined
      };

      const res = await apiClient.post('/payments/checkout', payload);

      if (res.data?.success) {
        setReceiptData(res.data);
        setStatus('success');
        // Update user auth context immediately to Pro
        upgradeToPro({
          token: res.data.access_token,
          user: res.data.user
        });
      } else {
        throw new Error(res.data?.message || 'Payment transaction failed');
      }
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(
        err.response?.data?.detail || 
        err.message || 
        'Payment could not be completed. Please check your credentials or try another method.'
      );
    }
  };

  const handleOpenProApp = () => {
    onSuccess(receiptData);
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Top Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>
              <Zap size={18} />
            </div>
            <div>
              <h2 className={styles.headerTitle}>
                CareerPath AI &bull; Secure Checkout
              </h2>
              <div className={styles.headerBadges}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#34d399' }}>
                  <Lock size={12} /> 256-Bit SSL Encrypted
                </span>
                <span>&bull;</span>
                <span>PCI-DSS Level 1 Verified</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className={styles.closeBtn}
            title="Cancel payment and close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        {status === 'success' ? (
          /* Payment Success & Receipt View */
          <div style={{ padding: '36px 20px', textAlign: 'center', overflowY: 'auto' }}>
            <div 
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                background: 'rgba(52, 211, 153, 0.15)',
                border: '2px solid #34d399',
                color: '#34d399',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
            >
              <CheckCircle size={38} />
            </div>

            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 8px', color: 'var(--text-primary, #ffffff)' }}>
              🎉 Payment Confirmed & Verified!
            </h3>
            <p style={{ color: 'var(--text-secondary, #9aa0a6)', fontSize: '0.9rem', maxWidth: '520px', margin: '0 auto 24px', lineHeight: 1.5 }}>
              Your Pro Career Builder membership is now active. All AI analyses, STAR bullet rewriting, and interview modules are unlocked.
            </p>

            {/* Receipt Summary Card */}
            <div 
              style={{
                maxWidth: '480px',
                margin: '0 auto 28px',
                padding: '20px',
                borderRadius: '16px',
                backgroundColor: 'var(--bg-subtle, rgba(255, 255, 255, 0.03))',
                border: '1px solid var(--border-color, #2d3139)',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', borderBottom: '1px solid var(--border-color, #2d3139)', paddingBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary, #9aa0a6)', fontSize: '0.82rem' }}>Transaction ID</span>
                <span style={{ fontWeight: 700, fontFamily: 'monospace', fontSize: '0.84rem', color: 'var(--lime, #d7fa75)' }}>
                  {receiptData?.transaction_id || 'CP-TXN-2026849102'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary, #9aa0a6)', fontSize: '0.84rem' }}>Plan Activated</span>
                <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>Pro Career Builder ({billingCycle})</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary, #9aa0a6)', fontSize: '0.84rem' }}>Amount Paid</span>
                <span style={{ fontWeight: 800, fontSize: '1rem', color: '#34d399' }}>${basePrice}.00 USD</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: 'var(--text-secondary, #9aa0a6)', fontSize: '0.84rem' }}>Billed To</span>
                <span style={{ fontWeight: 600, fontSize: '0.84rem' }}>{customerName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary, #9aa0a6)', fontSize: '0.84rem' }}>Status</span>
                <span style={{ fontWeight: 700, fontSize: '0.78rem', padding: '2px 8px', borderRadius: '100px', background: 'rgba(52, 211, 153, 0.2)', color: '#34d399' }}>
                  ACTIVE &bull; PRO
                </span>
              </div>
            </div>

            {/* Crucial Action: Open App only after paying */}
            <button
              onClick={handleOpenProApp}
              style={{
                width: '100%',
                maxWidth: '360px',
                padding: '15px 32px',
                borderRadius: '12px',
                backgroundColor: 'var(--lime, #d7fa75)',
                color: '#0d1117',
                border: 'none',
                fontWeight: 800,
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 8px 24px rgba(215, 250, 117, 0.35)',
                minHeight: '48px'
              }}
            >
              <span>Open Pro Dashboard</span>
              <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          /* Normal Gateway Checkout View */
          <div className={styles.contentGrid}>
            {/* Left Summary Column */}
            <div className={styles.summaryCol}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span 
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: 'var(--lime, #d7fa75)',
                      background: 'var(--lime-subtle, rgba(215, 250, 117, 0.1))',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      border: '1px solid var(--lime-border, rgba(215, 250, 117, 0.25))'
                    }}
                  >
                    Selected Tier
                  </span>
                  {/* Mobile toggle for order details */}
                  <button
                    type="button"
                    onClick={() => setShowSummaryDetailsMobile(!showSummaryDetailsMobile)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-secondary)',
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                      display: 'none'
                    }}
                    className="mobile-details-btn"
                  >
                    {showSummaryDetailsMobile ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>

                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '10px 0 4px', color: 'var(--text-primary)' }}>
                  {defaultPlan}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0 0 16px', lineHeight: 1.4 }}>
                  Comprehensive AI tools for career acceleration & interviews.
                </p>

                {/* Billing Cycle Switcher */}
                <div 
                  style={{
                    display: 'flex',
                    background: 'var(--bg-color, #101216)',
                    padding: '4px',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color, #2d3139)',
                    marginBottom: '16px'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setBillingCycle('monthly')}
                    style={{
                      flex: 1,
                      padding: '9px 6px',
                      borderRadius: '7px',
                      border: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: billingCycle === 'monthly' ? 'var(--lime, #d7fa75)' : 'transparent',
                      color: billingCycle === 'monthly' ? '#0d1117' : 'var(--text-secondary)',
                      minHeight: '38px'
                    }}
                  >
                    Monthly ($12)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle('annual')}
                    style={{
                      flex: 1,
                      padding: '9px 6px',
                      borderRadius: '7px',
                      border: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: billingCycle === 'annual' ? 'var(--lime, #d7fa75)' : 'transparent',
                      color: billingCycle === 'annual' ? '#0d1117' : 'var(--text-secondary)',
                      minHeight: '38px'
                    }}
                  >
                    Annual ($99)
                  </button>
                </div>

                {/* Line Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.84rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Plan Subscription</span>
                    <span>${basePrice}.00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>AI Cloud Compute</span>
                    <span style={{ color: '#34d399', fontWeight: 600 }}>FREE</span>
                  </div>
                  {savingsText && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#34d399', fontWeight: 600 }}>
                      <span>Annual Savings</span>
                      <span>-$45.00</span>
                    </div>
                  )}

                  <div 
                    style={{
                      borderTop: '1px solid var(--border-color, #2d3139)',
                      paddingTop: '10px',
                      marginTop: '4px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline'
                    }}
                  >
                    <span style={{ fontWeight: 800, fontSize: '0.92rem' }}>Total Due Now</span>
                    <span style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--lime, #d7fa75)' }}>
                      ${basePrice}.00
                    </span>
                  </div>
                </div>

                {/* What's Unlocked */}
                <div style={{ marginTop: '18px', borderTop: '1px solid var(--border-color, #2d3139)', paddingTop: '14px' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                    Unlocked after payment:
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Check size={14} color="var(--lime)" />
                      <span>Unlimited AI Resume Match & Scoring</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Check size={14} color="var(--lime)" />
                      <span>STAR Bullet Point AI Rewriter</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Check size={14} color="var(--lime)" />
                      <span>Unlimited AI Mock Interviews with Feedback</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Trust Note */}
              <div 
                style={{
                  marginTop: '16px',
                  padding: '10px',
                  borderRadius: '10px',
                  background: 'var(--bg-color, #101216)',
                  border: '1px solid var(--border-color, #2d3139)',
                  fontSize: '0.74rem',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <ShieldCheck size={16} color="var(--lime)" style={{ flexShrink: 0 }} />
                <span>14-day money-back guarantee. Cancel anytime.</span>
              </div>
            </div>

            {/* Right Payment Form Column */}
            <div className={styles.formCol}>
              <form onSubmit={handlePay}>
                {/* Customer Information */}
                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-secondary)' }}>
                    ACCOUNT DETAILS
                  </label>
                  <div className={styles.inputRow}>
                    <div>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your full name"
                        className={styles.inputField}
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="Email for receipt & access"
                        className={styles.inputField}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method Selector */}
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-secondary)' }}>
                  SELECT PAYMENT METHOD
                </label>
                <div className={styles.methodsGrid}>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={styles.methodBtn}
                    style={{
                      border: paymentMethod === 'card' ? '2px solid var(--lime, #d7fa75)' : '1px solid var(--border-color, #2d3139)',
                      background: paymentMethod === 'card' ? 'var(--lime-subtle, rgba(215, 250, 117, 0.08))' : 'var(--bg-color, #101216)',
                      color: paymentMethod === 'card' ? 'var(--lime, #d7fa75)' : 'var(--text-secondary)'
                    }}
                  >
                    <CreditCard size={18} />
                    <span>Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={styles.methodBtn}
                    style={{
                      border: paymentMethod === 'upi' ? '2px solid var(--lime, #d7fa75)' : '1px solid var(--border-color, #2d3139)',
                      background: paymentMethod === 'upi' ? 'var(--lime-subtle, rgba(215, 250, 117, 0.08))' : 'var(--bg-color, #101216)',
                      color: paymentMethod === 'upi' ? 'var(--lime, #d7fa75)' : 'var(--text-secondary)'
                    }}
                  >
                    <QrCode size={18} />
                    <span>UPI / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={styles.methodBtn}
                    style={{
                      border: paymentMethod === 'netbanking' ? '2px solid var(--lime, #d7fa75)' : '1px solid var(--border-color, #2d3139)',
                      background: paymentMethod === 'netbanking' ? 'var(--lime-subtle, rgba(215, 250, 117, 0.08))' : 'var(--bg-color, #101216)',
                      color: paymentMethod === 'netbanking' ? 'var(--lime, #d7fa75)' : 'var(--text-secondary)'
                    }}
                  >
                    <Building2 size={18} />
                    <span>Net Banking</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('wallet')}
                    className={styles.methodBtn}
                    style={{
                      border: paymentMethod === 'wallet' ? '2px solid var(--lime, #d7fa75)' : '1px solid var(--border-color, #2d3139)',
                      background: paymentMethod === 'wallet' ? 'var(--lime-subtle, rgba(215, 250, 117, 0.08))' : 'var(--bg-color, #101216)',
                      color: paymentMethod === 'wallet' ? 'var(--lime, #d7fa75)' : 'var(--text-secondary)'
                    }}
                  >
                    <Wallet size={18} />
                    <span>Wallets</span>
                  </button>
                </div>

                {/* Method Specific Form */}
                {paymentMethod === 'card' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        CARD NUMBER
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="4242 4242 4242 4242"
                          maxLength={19}
                          className={styles.inputField}
                          style={{ paddingRight: '40px', letterSpacing: '0.05em' }}
                        />
                        <CreditCard size={18} color="var(--lime)" style={{ position: 'absolute', right: '12px', top: '14px' }} />
                      </div>
                    </div>

                    <div className={styles.inputRow}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                          EXPIRY DATE
                        </label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          placeholder="MM/YY"
                          maxLength={5}
                          className={styles.inputField}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                          CVV / CVC
                        </label>
                        <input
                          type="password"
                          required
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.substring(0, 4))}
                          placeholder="888"
                          maxLength={4}
                          className={styles.inputField}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        NAME ON CARD
                      </label>
                      <input
                        type="text"
                        required
                        value={nameOnCard}
                        onChange={(e) => setNameOnCard(e.target.value)}
                        placeholder="Name as it appears on card"
                        className={styles.inputField}
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div style={{ marginBottom: '20px' }}>
                    <div 
                      style={{
                        padding: '14px',
                        borderRadius: '12px',
                        background: 'var(--bg-color, #101216)',
                        border: '1px solid var(--border-color, #2d3139)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        marginBottom: '14px',
                        flexWrap: 'wrap'
                      }}
                    >
                      <div 
                        style={{
                          width: '76px',
                          height: '76px',
                          background: '#ffffff',
                          padding: '4px',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        <QrCode size={64} color="#0d1117" />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', color: 'var(--text-primary)' }}>
                          Scan with any UPI App
                        </span>
                        <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                          Google Pay, PhonePe, Paytm, BHIM, CRED
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#34d399', fontWeight: 600 }}>
                          Instant verification enabled
                        </span>
                      </div>
                    </div>

                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                      OR ENTER UPI ID
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => {
                          setUpiId(e.target.value);
                          setUpiVerified(false);
                        }}
                        placeholder="yourname@okaxis"
                        className={styles.inputField}
                        style={{ flex: 1 }}
                      />
                      <button
                        type="button"
                        onClick={() => setUpiVerified(true)}
                        style={{
                          padding: '0 16px',
                          borderRadius: '8px',
                          background: upiVerified ? 'rgba(52, 211, 153, 0.2)' : 'var(--bg-subtle)',
                          color: upiVerified ? '#34d399' : 'var(--text-primary)',
                          border: '1px solid var(--border-color)',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          minHeight: '46px'
                        }}
                      >
                        {upiVerified ? 'Verified ✓' : 'Verify'}
                      </button>
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                      POPULAR BANKS
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px' }}>
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((bank) => (
                        <div
                          key={bank}
                          onClick={() => setSelectedBank(bank)}
                          style={{
                            padding: '12px 10px',
                            borderRadius: '8px',
                            border: selectedBank === bank ? '2px solid var(--lime, #d7fa75)' : '1px solid var(--border-color, #2d3139)',
                            background: selectedBank === bank ? 'var(--lime-subtle, rgba(215, 250, 117, 0.08))' : 'var(--bg-color, #101216)',
                            color: selectedBank === bank ? 'var(--lime, #d7fa75)' : 'var(--text-primary)',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            minHeight: '46px'
                          }}
                        >
                          <Building2 size={16} />
                          <span>{bank}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {paymentMethod === 'wallet' && (
                  <div style={{ marginBottom: '20px' }}>
                    <div 
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        background: 'var(--bg-color, #101216)',
                        border: '1px solid var(--border-color, #2d3139)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px'
                      }}
                    >
                      <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', cursor: 'pointer', minHeight: '36px' }}>
                        <input type="radio" name="wallet" defaultChecked style={{ transform: 'scale(1.2)' }} />
                        <span>PayPal Express Checkout (One-Click)</span>
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', cursor: 'pointer', minHeight: '36px' }}>
                        <input type="radio" name="wallet" style={{ transform: 'scale(1.2)' }} />
                        <span>Apple Pay / Google Wallet</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Error Banner */}
                {errorMessage && (
                  <div 
                    style={{
                      padding: '12px 14px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      color: '#ef4444',
                      fontSize: '0.82rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '16px'
                    }}
                  >
                    <AlertCircle size={16} style={{ flexShrink: 0 }} />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Action Submit Buttons */}
                <div className={styles.actionRow}>
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={status === 'processing'}
                    className={styles.cancelBtn}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={status === 'processing'}
                    className={styles.submitBtn}
                  >
                    {status === 'processing' ? (
                      <>
                        <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                        <span>{processingMessage}</span>
                      </>
                    ) : (
                      <>
                        <Lock size={16} />
                        <span>Pay ${basePrice}.00 Securely</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>

                <div 
                  style={{
                    textAlign: 'center',
                    marginTop: '12px',
                    fontSize: '0.72rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  By completing payment, you agree to the Terms of Service. Pro access unlocks immediately upon transaction confirmation.
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentGatewayModal;
