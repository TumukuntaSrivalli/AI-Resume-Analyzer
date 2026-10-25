import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', path: '/', sub: '' },
    { name: 'Resume Analyzer', path: '/analyze', sub: 'जांच' },
    { name: 'Career Paths', path: '/careers', sub: 'दिशा' },
    { name: 'Skill Development', path: '/skills', sub: 'कौशल' },
    { name: 'Roadmap', path: '/roadmap', sub: 'संकल्प' },
    { name: 'Interview Practice', path: '/interview', sub: 'अभ्यास' },
    { name: 'Resume Editor', path: '/editor', sub: 'विकास' },
    { name: 'Portfolio', path: '/portfolio', sub: 'प्रमाण' },
    { name: 'Settings', path: '/settings', sub: 'व्यवस्था' },
    { name: 'About', path: '/about', sub: 'परिचय' }
  ];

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
