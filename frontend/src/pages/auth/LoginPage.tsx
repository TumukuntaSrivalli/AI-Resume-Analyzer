import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AuthLayout from '../../components/auth/AuthLayout';
import styles from './AuthForms.module.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

  React.useEffect(() => {
    if (isAuthenticated) {
      const from = (location.state as any)?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/.test(trimmedEmail)) {
      newErrors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const user = await login(email.trim(), password, rememberMe);
      // If user has not completed onboarding, route them to onboarding wizard
      const from = (location.state as any)?.from?.pathname;
      if (!user.is_onboarded) {
        navigate('/onboarding', { replace: true });
      } else if (from) {
        navigate(from, { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err: any) {
      setErrors({ general: err.message || 'Authentication failed. Please verify your email and password.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to resume analysis, skill tracks, and interview practice."
      tagline="CareerPath AI Authentication"
    >
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {errors.general && (
          <div className={`${styles.alertBanner} ${styles.alertError}`}>
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{errors.general}</span>
          </div>
        )}

        {/* Email Address */}
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel} htmlFor="login-email">
            <span>Email Address</span>
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              onBlur={() => {
                if (email.trim() && !/^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/.test(email.trim())) {
                  setErrors((prev) => ({ ...prev, email: 'Please enter a valid email address.' }));
                }
              }}
              placeholder="you@example.com"
              className={`${styles.inputField} ${errors.email ? styles.inputFieldError : ''}`}
              disabled={isSubmitting}
            />
            <Mail size={16} className={styles.inputIcon} />
          </div>
          {errors.email && <span className={styles.errorText}>{errors.email}</span>}
        </div>

        {/* Password */}
        <div className={styles.inputGroup}>
          <div className={styles.inputLabel}>
            <label htmlFor="login-password">Password</label>
            <Link to="/forgot-password" className={styles.switchLink} style={{ fontSize: '0.78rem' }}>
              Forgot password?
            </Link>
          </div>
          <div className={styles.inputWrapper}>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              placeholder="••••••••"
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
        </div>

        {/* Remember Me */}
        <label className={styles.checkboxContainer}>
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className={styles.checkboxInput}
            disabled={isSubmitting}
          />
          <span>Remember this session on this device</span>
        </label>

        {/* Submit */}
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className={styles.spinner} />
              <span>Verifying Credentials...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>

        {/* Optional Google SSO Option */}
        <div className={styles.divider}>
          <div className={styles.dividerLine} />
          <span>Or Continue With</span>
          <div className={styles.dividerLine} />
        </div>

        <button
          type="button"
          className={styles.oauthBtn}
          onClick={() => {
            // Demonstration fallback notification
            alert('Google Single Sign-On is configured for corporate workspace accounts. Please sign in with your email and password.');
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
            <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.16 0 9.98 0 12c0 2.02.45 3.84 1.25 5.42l4.03-3.15z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
          </svg>
          <span>Continue with Google</span>
        </button>

        <p className={styles.switchPrompt}>
          Don't have an account?
          <Link to="/signup" className={styles.switchLink}>
            Create one now
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;

