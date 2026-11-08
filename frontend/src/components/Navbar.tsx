import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FileSearch,
  FileEdit,
  Briefcase,
  Compass,
  Layers,
  Map,
  ChevronDown,
  User as UserIcon,
  History as HistoryIcon,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  // Dropdown states
  const [careerToolsOpen, setCareerToolsOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Mobile sub-menus
  const [mobileToolsOpen, setMobileToolsOpen] = useState(true);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(true);

  // Refs for outside-click closing
  const careerToolsRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (careerToolsRef.current && !careerToolsRef.current.contains(target)) {
        setCareerToolsOpen(false);
      }
      if (exploreRef.current && !exploreRef.current.contains(target)) {
        setExploreOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCareerToolsOpen(false);
        setExploreOpen(false);
        setUserDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setCareerToolsOpen(false);
    setExploreOpen(false);
    setUserDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  // Active state helpers
  const isCareerToolsActive = ['/analyze', '/editor', '/portfolio'].includes(location.pathname);
  const isExploreActive =
    location.pathname.startsWith('/careers') ||
    ['/skills', '/roadmap'].includes(location.pathname);

  // Dropdown items definition
  const careerToolItems = [
    {
      title: 'Resume Analyzer',
      desc: 'AI rubric scoring & live keyword gap analysis',
      path: '/analyze',
      icon: <FileSearch size={18} />
    },
    {
      title: 'Resume Editor',
      desc: 'Refine bullets with quantified action verbs',
      path: '/editor',
      icon: <FileEdit size={18} />
    },
    {
      title: 'Portfolio',
      desc: 'Showcase verified capstones & proof-of-work',
      path: '/portfolio',
      icon: <Briefcase size={18} />
    }
  ];

  const exploreItems = [
    {
      title: 'Career Paths',
      desc: 'Explore 9 top engineering & tech tracks',
      path: '/careers',
      icon: <Compass size={18} />
    },
    {
      title: 'Skill Development',
      desc: 'Interactive skill tree & verification matrix',
      path: '/skills',
      icon: <Layers size={18} />
    },
    {
      title: 'Learning Roadmap',
      desc: 'Step-by-step milestone curriculum',
      path: '/roadmap',
      icon: <Map size={18} />
    }
  ];

  return (
    <>
      <header className={styles.navbar}>
        {/* 1. Brand Logo */}
        <Link to="/" className={styles.brandLink} aria-label="CareerPathAI Home">
          <BrandLogo size={32} />
        </Link>

        {/* 2. Central Navigation Links */}
        <nav className={styles.navLinks} aria-label="Main Navigation">
          {/* Home */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            Home
          </NavLink>

          {/* Dashboard */}
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            Dashboard
          </NavLink>

          {/* Career Tools Dropdown */}
          <div className={styles.navItemWrapper} ref={careerToolsRef}>
            <button
              type="button"
              className={`${styles.navDropdownTrigger} ${
                isCareerToolsActive || careerToolsOpen ? styles.navTriggerActive : ''
              }`}
              onClick={() => {
                setCareerToolsOpen(!careerToolsOpen);
                setExploreOpen(false);
              }}
              aria-expanded={careerToolsOpen}
              aria-haspopup="true"
            >
              <span>Career Tools</span>
              <span
                className={`${styles.dropdownChevron} ${
                  careerToolsOpen ? styles.dropdownChevronOpen : ''
                }`}
              >
                <ChevronDown size={14} />
              </span>
            </button>

            {careerToolsOpen && (
              <div className={styles.dropdownPopover} role="menu">
                {careerToolItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`${styles.dropdownItem} ${
                        isActive ? styles.dropdownItemActive : ''
                      }`}
                      role="menuitem"
                      onClick={() => setCareerToolsOpen(false)}
                    >
                      <div className={styles.dropdownIconBox}>{item.icon}</div>
                      <div className={styles.dropdownTextCol}>
                        <span className={styles.dropdownItemTitle}>{item.title}</span>
                        <span className={styles.dropdownItemDesc}>{item.desc}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Explore Dropdown */}
          <div className={styles.navItemWrapper} ref={exploreRef}>
            <button
              type="button"
              className={`${styles.navDropdownTrigger} ${
                isExploreActive || exploreOpen ? styles.navTriggerActive : ''
              }`}
              onClick={() => {
                setExploreOpen(!exploreOpen);
                setCareerToolsOpen(false);
              }}
              aria-expanded={exploreOpen}
              aria-haspopup="true"
            >
              <span>Explore</span>
              <span
                className={`${styles.dropdownChevron} ${
                  exploreOpen ? styles.dropdownChevronOpen : ''
                }`}
              >
                <ChevronDown size={14} />
              </span>
            </button>

            {exploreOpen && (
              <div className={styles.dropdownPopover} role="menu">
                {exploreItems.map((item) => {
                  const isActive =
                    item.path === '/careers'
                      ? location.pathname.startsWith('/careers')
                      : location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`${styles.dropdownItem} ${
                        isActive ? styles.dropdownItemActive : ''
                      }`}
                      role="menuitem"
                      onClick={() => setExploreOpen(false)}
                    >
                      <div className={styles.dropdownIconBox}>{item.icon}</div>
                      <div className={styles.dropdownTextCol}>
                        <span className={styles.dropdownItemTitle}>{item.title}</span>
                        <span className={styles.dropdownItemDesc}>{item.desc}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Interview Prep */}
          <NavLink
            to="/interview"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            Interview Prep
          </NavLink>

          {/* Pricing */}
          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            Pricing
          </NavLink>
        </nav>

        {/* 3. Right Side Actions */}
        <div className={styles.navRight}>
          <ThemeToggle />

          {isAuthenticated && user ? (
            /* Logged In: User Profile Avatar & Dropdown */
            <div className={styles.navItemWrapper} ref={userMenuRef}>
              <button
                type="button"
                className={styles.userTrigger}
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                aria-expanded={userDropdownOpen}
                aria-haspopup="true"
                aria-label="User Account Menu"
              >
                <div className={styles.userAvatar}>
                  {user.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span>{user.full_name ? user.full_name.split(' ')[0] : 'Profile'}</span>
                {user.is_pro && (
                  <span
                    style={{
                      fontSize: '0.64rem',
                      fontWeight: 800,
                      background: 'var(--lime)',
                      color: '#0d1117',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      letterSpacing: '0.04em',
                      lineHeight: 1
                    }}
                  >
                    PRO
                  </span>
                )}
                <span
                  className={`${styles.dropdownChevron} ${
                    userDropdownOpen ? styles.dropdownChevronOpen : ''
                  }`}
                >
                  <ChevronDown size={13} />
                </span>
              </button>

              {userDropdownOpen && (
                <div className={styles.userDropdownPopover} role="menu">
                  <div className={styles.userDropdownHeader}>
                    <div className={styles.userName}>{user.full_name || 'User'}</div>
                    <div className={styles.userEmail}>{user.email}</div>
                  </div>

                  <Link
                    to="/onboarding"
                    className={styles.userDropdownLink}
                    role="menuitem"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <UserIcon size={15} />
                    <span>Profile</span>
                  </Link>

                  <Link
                    to="/history"
                    className={styles.userDropdownLink}
                    role="menuitem"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <HistoryIcon size={15} />
                    <span>History</span>
                  </Link>

                  <Link
                    to="/settings"
                    className={styles.userDropdownLink}
                    role="menuitem"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <SettingsIcon size={15} />
                    <span>Settings</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className={styles.signOutBtn}
                    role="menuitem"
                  >
                    <LogOut size={15} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Logged Out: Sign In & Highlighted Lime Get Started Button */
            <>
              <Link to="/login" className={styles.signInLink}>
                Sign In
              </Link>
              <Link to="/signup" className={styles.getStartedBtn}>
                <Sparkles size={14} />
                <span>Get Started</span>
              </Link>
            </>
          )}

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* 4. Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
            }
          >
            Dashboard
          </NavLink>

          {/* Career Tools Accordion */}
          <button
            type="button"
            className={styles.mobileSectionHeader}
            onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
            aria-expanded={mobileToolsOpen}
          >
            <span>Career Tools</span>
            <span
              className={`${styles.dropdownChevron} ${
                mobileToolsOpen ? styles.dropdownChevronOpen : ''
              }`}
            >
              <ChevronDown size={14} />
            </span>
          </button>
          {mobileToolsOpen && (
            <div className={styles.mobileSubLinks}>
              {careerToolItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileSubLink}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>
          )}

          {/* Explore Accordion */}
          <button
            type="button"
            className={styles.mobileSectionHeader}
            onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
            aria-expanded={mobileExploreOpen}
          >
            <span>Explore</span>
            <span
              className={`${styles.dropdownChevron} ${
                mobileExploreOpen ? styles.dropdownChevronOpen : ''
              }`}
            >
              <ChevronDown size={14} />
            </span>
          </button>
          {mobileExploreOpen && (
            <div className={styles.mobileSubLinks}>
              {exploreItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileSubLink}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>
          )}

          {/* Interview Prep */}
          <NavLink
            to="/interview"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
            }
          >
            Interview Prep
          </NavLink>

          {/* Pricing */}
          <NavLink
            to="/pricing"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
            }
          >
            Pricing
          </NavLink>

          {/* Mobile Auth Actions */}
          <div className={styles.mobileAuthBlock}>
            {isAuthenticated && user ? (
              <>
                <div style={{ padding: '0 4px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Signed in as <strong style={{ color: 'var(--text-primary)' }}>{user.full_name}</strong>
                </div>
                <Link
                  to="/onboarding"
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileSubLink}
                >
                  <UserIcon size={16} />
                  <span>Profile</span>
                </Link>
                <Link
                  to="/history"
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileSubLink}
                >
                  <HistoryIcon size={16} />
                  <span>History</span>
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileSubLink}
                >
                  <SettingsIcon size={16} />
                  <span>Settings</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  className={styles.signOutBtn}
                  style={{ padding: '10px 12px' }}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    fontSize: '0.88rem'
                  }}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className={styles.getStartedBtn}
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <Sparkles size={14} />
                  <span>Get Started</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
