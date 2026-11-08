import React, { useState } from 'react';
import { X, Building2, CheckCircle, Mail, User, Phone, Users, Send, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface CampusInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampusInquiryModal: React.FC<CampusInquiryModalProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const [institutionName, setInstitutionName] = useState('');
  const [contactName, setContactName] = useState(user?.full_name || '');
  const [workEmail, setWorkEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [cohortSize, setCohortSize] = useState('100 - 500 students');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate inquiry dispatch to campus team
    await new Promise((r) => setTimeout(r, 900));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.2s ease-out'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '560px',
          backgroundColor: 'var(--card-bg, #18191b)',
          border: '1px solid var(--border-color, #2d3139)',
          borderRadius: '20px',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7)',
          overflow: 'hidden',
          color: 'var(--text-primary, #ffffff)'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--border-color, #2d3139)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg-subtle, rgba(255, 255, 255, 0.02))'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--bg-subtle, rgba(255, 255, 255, 0.08))',
                border: '1px solid var(--border-color, #2d3139)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--lime, #d7fa75)'
              }}
            >
              <Building2 size={18} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>Campus & Enterprise Inquiry</h3>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary, #9aa0a6)' }}>
                Dedicated placement cells, university cohorts & bootcamps
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary, #9aa0a6)',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '8px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        {isSubmitted ? (
          <div style={{ padding: '36px 28px', textAlign: 'center' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(52, 211, 153, 0.15)',
                border: '2px solid #34d399',
                color: '#34d399',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 18px'
              }}
            >
              <CheckCircle size={34} />
            </div>

            <h4 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 8px', color: 'var(--text-primary)' }}>
              Inquiry Dispatched!
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '24px' }}>
              Thank you, <strong>{contactName || 'Partner'}</strong>. Our University & Campus Partnerships Director will reach out to <strong>{workEmail}</strong> within 24 business hours to set up your customized institution trial.
            </p>

            <button
              onClick={handleResetAndClose}
              style={{
                padding: '12px 28px',
                borderRadius: '10px',
                background: 'var(--lime, #d7fa75)',
                color: '#0d1117',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer'
              }}
            >
              Done & Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '22px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  INSTITUTION / UNIVERSITY / BOOTCAMP NAME *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    required
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder="e.g. National Institute of Technology / Stanford"
                    style={{
                      width: '100%',
                      padding: '11px 14px 11px 38px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color, #2d3139)',
                      background: 'var(--bg-color, #101216)',
                      color: 'var(--text-primary)',
                      fontSize: '0.88rem'
                    }}
                  />
                  <Building2 size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '5px' }}>
                    CONTACT PERSON *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your full name"
                      style={{
                        width: '100%',
                        padding: '11px 14px 11px 36px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color, #2d3139)',
                        background: 'var(--bg-color, #101216)',
                        color: 'var(--text-primary)',
                        fontSize: '0.88rem'
                      }}
                    />
                    <User size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '5px' }}>
                    WORK / OFFICIAL EMAIL *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="name@university.edu"
                      style={{
                        width: '100%',
                        padding: '11px 14px 11px 36px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color, #2d3139)',
                        background: 'var(--bg-color, #101216)',
                        color: 'var(--text-primary)',
                        fontSize: '0.88rem'
                      }}
                    />
                    <Mail size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '5px' }}>
                    PHONE NUMBER
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      style={{
                        width: '100%',
                        padding: '11px 14px 11px 36px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color, #2d3139)',
                        background: 'var(--bg-color, #101216)',
                        color: 'var(--text-primary)',
                        fontSize: '0.88rem'
                      }}
                    />
                    <Phone size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '5px' }}>
                    STUDENT COHORT SIZE
                  </label>
                  <div style={{ position: 'relative' }}>
                    <select
                      value={cohortSize}
                      onChange={(e) => setCohortSize(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '11px 14px 11px 36px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-color, #2d3139)',
                        background: 'var(--bg-color, #101216)',
                        color: 'var(--text-primary)',
                        fontSize: '0.88rem',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="50 - 100 students">50 - 100 students</option>
                      <option value="100 - 500 students">100 - 500 students</option>
                      <option value="500 - 2,000 students">500 - 2,000 students</option>
                      <option value="2,000+ students">2,000+ students</option>
                    </select>
                    <Users size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                  </div>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  SPECIFIC REQUIREMENTS / PLACEMENT GOALS
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your campus placement timelines, batch specialties, or API integrations required..."
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color, #2d3139)',
                    background: 'var(--bg-color, #101216)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    resize: 'vertical'
                  }}
                />
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '10px',
                  background: 'transparent',
                  border: '1px solid var(--border-color, #2d3139)',
                  color: 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  flex: 2,
                  padding: '12px 20px',
                  borderRadius: '10px',
                  background: 'var(--lime, #d7fa75)',
                  border: 'none',
                  color: '#0d1117',
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Campus Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CampusInquiryModal;

