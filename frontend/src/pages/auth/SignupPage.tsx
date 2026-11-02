import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Check, 
  X, 
  ArrowRight, 
  Loader2, 
  AlertCircle 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AuthLayout from '../../components/auth/AuthLayout';
import styles from './AuthForms.module.css';

interface PasswordCriteria {
  minLength: boolean;
  hasUpper: boolean;
  hasLower: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
}

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { signup, isAuthenticated } = useAuth();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Live password complexity evaluation
  const passwordCriteria: PasswordCriteria = useMemo(() => {
    return {
      minLength: password.length >= 8,
      hasUpper: /[A-Z]/.test(password),
      hasLower: /[a-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>\-_+=\[\]\\/'`~;]/.test(password)
    };
  }, [password]);

  // Overall strength score (0 to 5)
  const strengthScore = useMemo(() => {
    return Object.values(passwordCriteria).filter(Boolean).length;
  }, [passwordCriteria]);

  const strengthLabel = useMemo(() => {
    if (strengthScore <= 1) return { text: 'Weak', class: styles.strengthLabelWeak };
    if (strengthScore <= 3) return { text: 'Fair', class: styles.strengthLabelFair };
    if (strengthScore === 4) return { text: 'Good', class: styles.strengthLabelGood };
    return { text: 'Strong', class: styles.strengthLabelStrong };
  }, [strengthScore]);

  // Full Name Validator
  const validateName = (name: string): string | null => {
    const trimmed = name.trim();
    if (!trimmed) return 'Full name is required.';
    if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
    if (trimmed.length > 60) return 'Full name must not exceed 60 characters.';
    if (/\d/.test(trimmed)) return 'Full name cannot contain numbers (e.g. 1, 2, 3).';
    if (/[@#$%^&*()_+=\[\]{}|\\/<>?:;~`!]/.test(trimmed)) {
      return 'Full name cannot contain symbols (@, #, $, %, etc.).';
    }
    // Check characters: allow Unicode letters, spaces, hyphens, and apostrophes
    for (const char of trimmed) {
      if (!char.match(/[\p{L}\s'-]/u)) {
        return `Character "${char}" is not allowed. Only letters, spaces, hyphens, and apostrophes are valid.`;
      }
    }
    return null;
  };

  // Email Validator
  const validateEmail = (val: string): string | null => {
    const trimmed = val.trim();
    if (!trimmed) return 'Email address is required.';
    if (/\s/.test(val)) return 'Email address cannot contain internal spaces.';
    if (!/^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/.test(trimmed)) {
      return 'Please enter a valid email address (e.g. name@domain.com).';
    }
    return null;
  };

  // Confirm Password Validator
  const validateConfirmPassword = (val: string): string | null => {
    if (!val) return 'Please confirm your password.';
    if (val !== password) return 'Passwords do not match.';
    return null;
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = { ...errors };

    if (field === 'fullName') {
      const err = validateName(fullName);
      if (err) newErrors.fullName = err;
      else delete newErrors.fullName;
    }
    if (field === 'email') {
      const err = validateEmail(email);
      if (err) newErrors.email = err;
      else delete newErrors.email;
    }
    if (field === 'confirmPassword') {
      const err = validateConfirmPassword(confirmPassword);
      if (err) newErrors.confirmPassword = err;
      else delete newErrors.confirmPassword;
    }

    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
      terms: true
    });

    const nameErr = validateName(fullName);
    const emailErr = validateEmail(email);
    const confirmErr = validateConfirmPassword(confirmPassword);
    const allPassValid = Object.values(passwordCriteria).every(Boolean);

    const validationErrors: Record<string, string> = {};
    if (nameErr) validationErrors.fullName = nameErr;
    if (emailErr) validationErrors.email = emailErr;
    if (!allPassValid) validationErrors.password = 'Password must meet all 5 security criteria below.';
    if (confirmErr) validationErrors.confirmPassword = confirmErr;
    if (!termsAccepted) validationErrors.terms = 'You must accept the Terms and Conditions to proceed.';

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await signup({
        full_name: fullName.trim().replace(/\s+/g, ' '),
        email: email.trim().toLowerCase(),
        password,
        confirm_password: confirmPassword,
        terms_accepted: termsAccepted
      });

      // Redirect immediately to Onboarding
      navigate('/onboarding', { replace: true });
    } catch (err: any) {
      setErrors({ general: err.message || 'Signup failed. Please review your details and try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Start your personalized AI career journey, ATS audit, and skill roadmap."
      tagline="Join CareerPath AI"
    >
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {errors.general && (
          <div className={`${styles.alertBanner} ${styles.alertError}`}>
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{errors.general}</span>
          </div>
        )}

        {/* Full Name */}
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel} htmlFor="signup-name">
            <span>Full Name</span>
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="signup-name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (touched.fullName) {
                  const err = validateName(e.target.value);
                  setErrors((prev) => ({ ...prev, fullName: err || undefined }));
                }
              }}
              onBlur={() => handleBlur('fullName')}
              placeholder="e.g. Srivalli Tumukunta"
              className={`${styles.inputField} ${errors.fullName ? styles.inputFieldError : ''}`}
              disabled={isSubmitting}
            />
            <User size={16} className={styles.inputIcon} />
          </div>
          {errors.fullName ? (
            <span className={styles.errorText}>{errors.fullName}</span>
          ) : (
            <span className={styles.hintText}>Accepts letters, hyphens, and apostrophes (e.g. O'Connor, Mary-Jane).</span>
          )}
        </div>

        {/* Email Address */}
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel} htmlFor="signup-email">
            <span>Email Address</span>
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (touched.email) {
                  const err = validateEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: err || undefined }));
                }
              }}
              onBlur={() => handleBlur('email')}
              placeholder="you@domain.com"
              className={`${styles.inputField} ${errors.email ? styles.inputFieldError : ''}`}
              disabled={isSubmitting}
            />
            <Mail size={16} className={styles.inputIcon} />
          </div>
          {errors.email && <span className={styles.errorText}>{errors.email}</span>}
        </div>

        {/* Password */}
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel} htmlFor="signup-password">
            <span>Password</span>
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              placeholder="Create a strong password"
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

          {/* Visible Password Strength Checklist */}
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

        {/* Confirm Password */}
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel} htmlFor="signup-confirm-password">
            <span>Confirm Password</span>
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="signup-confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (touched.confirmPassword) {
                  const err = validateConfirmPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, confirmPassword: err || undefined }));
                }
              }}
              onBlur={() => handleBlur('confirmPassword')}
              placeholder="Re-enter password"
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

        {/* Terms and Conditions Checkbox */}
        <div className={styles.inputGroup}>
          <label className={styles.checkboxContainer}>
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => {
                setTermsAccepted(e.target.checked);
                if (e.target.checked && errors.terms) {
                  setErrors((prev) => ({ ...prev, terms: undefined }));
                }
              }}
              className={styles.checkboxInput}
              disabled={isSubmitting}
            />
            <span>
              I agree to the <span style={{ color: 'var(--lime)', fontWeight: 600 }}>Terms of Service</span> and{' '}
              <span style={{ color: 'var(--lime)', fontWeight: 600 }}>Privacy Policy</span>.
            </span>
          </label>
          {errors.terms && <span className={styles.errorText}>{errors.terms}</span>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className={styles.spinner} />
              <span>Creating Your Account...</span>
            </>
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>

        <p className={styles.switchPrompt}>
          Already registered?
          <Link to="/login" className={styles.switchLink}>
            Sign In here
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default SignupPage;
