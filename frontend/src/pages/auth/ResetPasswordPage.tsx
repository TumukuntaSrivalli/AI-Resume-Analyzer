import React, { useState, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Eye, EyeOff, Check, X, ArrowRight, Loader2, AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import { apiClient } from '../../api';
import AuthLayout from '../../components/auth/AuthLayout';
import styles from './AuthForms.module.css';

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tokenFromUrl = searchParams.get('token') || '';

  const [token, setToken] = useState(tokenFromUrl);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Password Criteria
  const passwordCriteria = useMemo(() => {
    return {
      minLength: password.length >= 8,
      hasUpper: /[A-Z]/.test(password),
      hasLower: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>\-_+=\[\]\\/'`~;]/.test(password)
    };
  }, [password]);

  const strengthScore = useMemo(() => {
    return Object.values(passwordCriteria).filter(Boolean).length;
  }, [passwordCriteria]);

  const strengthLabel = useMemo(() => {
    if (strengthScore <= 1) return { text: 'Weak', class: styles.strengthLabelWeak };
    if (strengthScore <= 3) return { text: 'Fair', class: styles.strengthLabelFair };
    if (strengthScore === 4) return { text: 'Good', class: styles.strengthLabelGood };
    return { text: 'Strong', class: styles.strengthLabelStrong };
  }, [strengthScore]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const newErrors: Record<string, string> = {};
    if (!token.trim()) newErrors.token = 'Reset token is required.';
    const allPassValid = Object.values(passwordCriteria).every(Boolean);
    if (!allPassValid) newErrors.password = 'New password must fulfill all 5 security criteria.';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await apiClient.post('/auth/reset-password', {
        token: token.trim(),
        password,
        confirm_password: confirmPassword
      });
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2500);
    } catch (err: any) {
      setErrors({ general: err.message || 'Unable to reset password. The link may have expired.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Set New Password"
      subtitle="Create a secure, fresh password for your CareerPath account."
      tagline="Security Update"
    >
      {isSuccess ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'center' }}>
          <div className={`${styles.alertBanner} ${styles.alertSuccess}`}>
            <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
            <div>
              <p style={{ fontWeight: 700, marginBottom: 4 }}>Password Updated Successfully!</p>
              <p>Your new credentials are now active. Redirecting you to sign in...</p>
            </div>
          </div>
          <Link to="/login" className={styles.submitBtn} style={{ textDecoration: 'none', marginTop: '10px' }}>
            <span>Sign In Immediately</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {errors.general && (
            <div className={`${styles.alertBanner} ${styles.alertError}`}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{errors.general}</span>
            </div>
          )}

          {/* Reset Token Input if not provided via query param */}
          {!tokenFromUrl && (
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel} htmlFor="reset-token">
                <span>Reset Token</span>
              </label>
              <div className={styles.inputWrapper}>
                <input
                  id="reset-token"
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="Paste reset token here"
                  className={`${styles.inputField} ${errors.token ? styles.inputFieldError : ''}`}
                  disabled={isSubmitting}
                />
                <KeyRound size={16} className={styles.inputIcon} />
              </div>
              {errors.token && <span className={styles.errorText}>{errors.token}</span>}
            </div>
          )}

          {/* New Password */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel} htmlFor="new-password">
              <span>New Password</span>
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="new-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className={`${styles.inputField} ${errors.password ? styles.inputFieldError : ''}`}
                disabled={isSubmitting}
              />
              <Lock size={16} className={styles.inputIcon} />
              <button
                type="button"
                className={styles.passwordToggleBtn}
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className={styles.errorText}>{errors.password}</span>}

            {/* Password checklist */}
            {password.length > 0 && (
              <div className={styles.strengthContainer}>
                <div className={styles.strengthHeader}>
                  <span>Password Strength</span>
                  <span className={strengthLabel.class}>{strengthLabel.text}</span>
                </div>
                <div className={styles.strengthBarWrapper}>
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <div
                      key={lvl}
                      className={styles.strengthSegment}
                      style={{
                        backgroundColor:
                          strengthScore >= lvl
                            ? strengthScore <= 2
                              ? 'var(--danger)'
                              : strengthScore <= 4
                              ? 'var(--warning)'
                              : 'var(--lime)'
                            : 'var(--border-color)'
                      }}
                    />
                  ))}
                </div>

                <div className={styles.strengthChecklist}>
                  <div className={`${styles.checkItem} ${passwordCriteria.minLength ? styles.checkItemValid : ''}`}>
                    {passwordCriteria.minLength ? <Check size={12} /> : <X size={12} />}
                    <span>Min 8 characters</span>
                  </div>
                  <div className={`${styles.checkItem} ${passwordCriteria.hasUpper ? styles.checkItemValid : ''}`}>
                    {passwordCriteria.hasUpper ? <Check size={12} /> : <X size={12} />}
                    <span>One uppercase letter</span>
                  </div>
                  <div className={`${styles.checkItem} ${passwordCriteria.hasLower ? styles.checkItemValid : ''}`}>
                    {passwordCriteria.hasLower ? <Check size={12} /> : <X size={12} />}
                    <span>One lowercase letter</span>
                  </div>
                  <div className={`${styles.checkItem} ${passwordCriteria.hasNumber ? styles.checkItemValid : ''}`}>
                    {passwordCriteria.hasNumber ? <Check size={12} /> : <X size={12} />}
                    <span>One number</span>
                  </div>
                  <div className={`${styles.checkItem} ${passwordCriteria.hasSpecial ? styles.checkItemValid : ''}`} style={{ gridColumn: 'span 2' }}>
                    {passwordCriteria.hasSpecial ? <Check size={12} /> : <X size={12} />}
                    <span>One special character (!@#$%^&*)</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Confirm New Password */}
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel} htmlFor="confirm-new-password">
              <span>Confirm New Password</span>
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="confirm-new-password"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-type new password"
                className={`${styles.inputField} ${errors.confirmPassword ? styles.inputFieldError : ''}`}
                disabled={isSubmitting}
              />
              <Lock size={16} className={styles.inputIcon} />
              <button
                type="button"
                className={styles.passwordToggleBtn}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                tabIndex={-1}
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.confirmPassword && <span className={styles.errorText}>{errors.confirmPassword}</span>}
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className={styles.spinner} />
                <span>Updating Password...</span>
              </>
            ) : (
              <>
                <span>Update Password</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
      )}
    </AuthLayout>
  );
};

export default ResetPasswordPage;

