import { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { Menu, X, ArrowRight, Sparkles, LogOut, Compass } from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const navItems = [
    { name: 'Home', path: '/', sub: '' },
    { name: 'Dashboard', path: '/dashboard', sub: '' },
    { name: 'Resume Analyzer', path: '/analyze', sub: '' },
    { name: 'Career Paths', path: '/careers', sub: '' },
    { name: 'Skill Development', path: '/skills', sub: '' },
    { name: 'Roadmap', path: '/roadmap', sub: '' },
    { name: 'Interview Practice', path: '/interview', sub: '' },
    { name: 'Resume Editor', path: '/editor', sub: '' },
    { name: 'Portfolio', path: '/portfolio', sub: '' },
    { name: 'History', path: '/history', sub: '' },
    { name: 'About', path: '/about', sub: '' }
  ];

  const handleLogout = async () => {
    await logout();
    setUserDropdown(false);
    navigate('/');
  };

  return (
    <>
      <nav className={styles.navbar}>
        <NavLink to="/" style={{ textDecoration: 'none' }}>
          <BrandLogo />
        </NavLink>

        <div className={styles.navLinks}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              <span>{item.name}</span>
              {item.sub && <span className={`${styles.navSub} devanagari`}>{item.sub}</span>}
            </NavLink>
          ))}
        </div>

        <div className={styles.navRight}>
          <ThemeToggle />

          {isAuthenticated && user ? (
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setUserDropdown(!userDropdown)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-color)',
                  padding: '6px 12px',
                  borderRadius: '100px',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                  fontSize: '0.84rem',
                  fontWeight: 600
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: 'var(--gradient-brand)',
                    color: '#121915',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.75rem'
                  }}
                >
                  {user.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span>{user.full_name?.split(' ')[0]}</span>
              </button>

              {userDropdown && (
                <div
                  style={{
                    position: 'absolute',
                    top: '115%',
                    right: 0,
                    width: '200px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '8px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
                    zIndex: 100,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                >
                  <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-color)', marginBottom: '4px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--text-primary)' }}>{user.full_name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{user.email}</div>
                  </div>
                  <Link
                    to="/onboarding"
                    onClick={() => setUserDropdown(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      color: 'var(--text-secondary)',
                      fontSize: '0.82rem',
                      fontWeight: 600
                    }}
                  >
                    <Compass size={14} /> Onboarding Profile
                  </Link>
                  <Link
                    to="/welcome"
                    onClick={() => setUserDropdown(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      color: 'var(--text-secondary)',
                      fontSize: '0.82rem',
                      fontWeight: 600
                    }}
                  >
                    <Sparkles size={14} /> Welcome Summary
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: 'none',
                      border: 'none',
                      color: 'var(--danger)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Link
                to="/login"
                style={{
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  padding: '6px 12px',
                  borderRadius: '8px'
                }}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                style={{
                  background: 'var(--lime)',
                  color: '#121915',
                  textDecoration: 'none',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  padding: '6px 14px',
                  borderRadius: '100px',
                  boxShadow: '0 2px 8px rgba(215, 250, 117, 0.25)'
                }}
              >
                Sign Up
              </Link>
            </div>
          )}

          <button
            className={`btn-primary ${styles.ctaBtn}`}
            onClick={() => navigate('/analyze')}
          >
            <Sparkles size={14} /> Analyze Resume
          </button>
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={styles.navLink}
              style={{ padding: '10px 14px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600 }}>{item.name}</span>
                {item.sub && <span className="devanagari" style={{ color: 'var(--primary)', fontSize: '0.75rem' }}>{item.sub}</span>}
              </div>
            </NavLink>
          ))}

          {/* Mobile Auth actions */}
          <div style={{ borderTop: '1px solid var(--border-color)', margin: '12px 0', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {isAuthenticated && user ? (
              <>
                <div style={{ padding: '4px 14px', fontSize: '0.85rem', fontWeight: 700 }}>
                  Signed in as {user.full_name}
                </div>
                <NavLink
                  to="/onboarding"
                  onClick={() => setMobileOpen(false)}
                  className={styles.navLink}
                  style={{ padding: '8px 14px' }}
                >
                  Onboarding Wizard
                </NavLink>
                <NavLink
                  to="/welcome"
                  onClick={() => setMobileOpen(false)}
                  className={styles.navLink}
                  style={{ padding: '8px 14px' }}
                >
                  Welcome Summary
                </NavLink>
                <button
                  type="button"
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--danger)',
                    padding: '8px 14px',
                    textAlign: 'left',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '10px', padding: '0 10px' }}>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-dark"
                  style={{ flex: 1, textAlign: 'center', textDecoration: 'none', padding: '10px' }}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary"
                  style={{ flex: 1, textAlign: 'center', textDecoration: 'none', padding: '10px' }}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <button
            className="btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
            onClick={() => {
              setMobileOpen(false);
              navigate('/analyze');
            }}
          >
            Analyze Resume <ArrowRight size={16} />
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
