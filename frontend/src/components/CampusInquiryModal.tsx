import React, { useState } from 'react';
import { X, Building2, CheckCircle, Mail, User, Phone, Users, Send, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import styles from './CampusInquiryModal.module.css';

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
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>
              <Building2 size={18} />
            </div>
            <div>
              <h3 className={styles.headerTitle}>Campus & Enterprise Inquiry</h3>
              <p className={styles.headerSubtitle}>
                Dedicated placement cells, university cohorts & bootcamps
              </p>
            </div>
          </div>

          <button onClick={onClose} className={styles.closeBtn} title="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        {isSubmitted ? (
          <div style={{ padding: '36px 24px', textAlign: 'center' }}>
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

            <h4 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 8px', color: 'var(--text-primary)' }}>
              Inquiry Dispatched!
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '24px' }}>
              Thank you, <strong>{contactName || 'Partner'}</strong>. Our University & Campus Partnerships Director will reach out to <strong>{workEmail}</strong> within 24 business hours to set up your customized institution trial.
            </p>

            <button
              onClick={handleResetAndClose}
              style={{
                padding: '13px 28px',
                borderRadius: '10px',
                background: 'var(--lime, #d7fa75)',
                color: '#0d1117',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                minHeight: '48px'
              }}
            >
              Done & Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.body}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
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
                    className={styles.inputField}
                  />
                  <Building2 size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                </div>
              </div>

              <div className={styles.gridTwo}>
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
                      className={styles.inputField}
                    />
                    <User size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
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
                      className={styles.inputField}
                    />
                    <Mail size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                  </div>
                </div>
              </div>

              <div className={styles.gridTwo}>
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
                      className={styles.inputField}
                    />
                    <Phone size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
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
                      className={styles.inputField}
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="50 - 100 students">50 - 100 students</option>
                      <option value="100 - 500 students">100 - 500 students</option>
                      <option value="500 - 2,000 students">500 - 2,000 students</option>
                      <option value="2,000+ students">2,000+ students</option>
                    </select>
                    <Users size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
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
                    padding: '11px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color, #2d3139)',
                    background: 'var(--bg-color, #101216)',
                    color: 'var(--text-primary)',
                    fontSize: '16px',
                    boxSizing: 'border-box',
                    resize: 'vertical'
                  }}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className={styles.actionRow}>
              <button
                type="button"
                onClick={onClose}
                className={styles.cancelBtn}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitBtn}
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
