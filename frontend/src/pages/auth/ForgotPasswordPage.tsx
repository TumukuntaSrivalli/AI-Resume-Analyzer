import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, ArrowLeft, Loader2, AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import { apiClient } from '../../api';
import AuthLayout from '../../components/auth/AuthLayout';
import styles from './AuthForms.module.css';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successInfo, setSuccessInfo] = useState<{ message: string; demoLink?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessInfo(null);

    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your registered email address.');
      return;
    }
    if (!/^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await apiClient.post('/auth/forgot-password', { email: trimmed });
      setSuccessInfo({
        message: res.data.message || 'If an account exists for this email, password reset instructions have been generated.',
        demoLink: res.data.demo_reset_link
      });
    } catch (err: any) {
      setError(err.message || 'Unable to process password reset request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Reset Your Password"
      subtitle="Enter your email to receive secure recovery instructions."
      tagline="Account Recovery"
    >
      {successInfo ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className={`${styles.alertBanner} ${styles.alertSuccess}`}>
            <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <p style={{ fontWeight: 600, marginBottom: 4 }}>Instructions Dispatched</p>
              <p>{successInfo.message}</p>
            </div>
          </div>

          {successInfo.demoLink && (
            <div
              style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--lime-border)',
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--lime)', fontWeight: 700, fontSize: '0.85rem' }}>
                <KeyRound size={16} />
                <span>Development Recovery Link</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Click below to immediately simulate following the secure email link to set your new password:
              </p>
              <Link
                to={successInfo.demoLink}
                className={styles.submitBtn}
                style={{ padding: '10px 14px', fontSize: '0.85rem', textDecoration: 'none', marginTop: '6px' }}
              >
                <span>Proceed to Reset Password</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          )}

          <Link
            to="/login"
            className={styles.oauthBtn}
            style={{ textDecoration: 'none' }}
          >
            <ArrowLeft size={16} />
            <span>Return to Sign In</span>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {error && (
            <div className={`${styles.alertBanner} ${styles.alertError}`}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          <div className={styles.inputGroup}>
            <label className={styles.inputLabel} htmlFor="forgot-email">
              <span>Registered Email Address</span>
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="name@domain.com"
                className={`${styles.inputField} ${error ? styles.inputFieldError : ''}`}
                disabled={isSubmitting}
              />
              <Mail size={16} className={styles.inputIcon} />
            </div>
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className={styles.spinner} />
                <span>Verifying Request...</span>
              </>
            ) : (
              <>
                <span>Send Reset Link</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>

          <p className={styles.switchPrompt}>
            Remembered your credentials?
            <Link to="/login" className={styles.switchLink}>
              Back to Sign In
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
};

export default ForgotPasswordPage;

