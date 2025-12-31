import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import '../../styles/marketing.css';
import { ThemeSwitcher } from '../ThemeSwitcher';

const MarketingNav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', path: '/features' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`marketing-nav ${isScrolled ? 'scrolled glass-strong' : 'glass'}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 'var(--z-sticky)',
        transition: 'all var(--transition-base)',
      }}
    >
      <div className="marketing-container">
        <div
          className="flex-between"
          style={{
            height: '72px',
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              textDecoration: 'none',
              color: 'var(--color-text-primary)',
              fontWeight: 'var(--font-weight-bold)',
              fontSize: 'var(--font-size-xl)',
              fontFamily: 'var(--font-heading)',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                background: 'var(--gradient-primary)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-glow)',
              }}
            >
              <Zap size={24} color="white" fill="white" />
            </div>
            <span>Fitness AI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  textDecoration: 'none',
                  color: location.pathname === link.path ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  fontWeight: 'var(--font-weight-medium)',
                  fontSize: 'var(--font-size-base)',
                  transition: 'color var(--transition-fast)',
                  position: 'relative',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
                onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  location.pathname === link.path ? 'var(--color-primary)' : 'var(--color-text-secondary)')
                }
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <ThemeSwitcher />
            <Link to="/login" className="marketing-btn marketing-btn-ghost marketing-btn-sm">
              Log In
            </Link>
            <Link to="/signup" className="marketing-btn marketing-btn-primary marketing-btn-sm">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="hide-desktop"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 'var(--space-2)',
              color: 'var(--color-text-primary)',
            }}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className="hide-desktop glass-strong"
            style={{
              position: 'absolute',
              top: '72px',
              left: 0,
              right: 0,
              borderBottom: '1px solid var(--color-border-light)',
              boxShadow: 'var(--shadow-lg)',
              animation: 'fadeIn 0.2s ease-out',
            }}
          >
            <div style={{ padding: 'var(--space-4)' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    display: 'block',
                    padding: 'var(--space-3)',
                    textDecoration: 'none',
                    color: location.pathname === link.path ? 'var(--color-primary)' : 'var(--color-text-primary)',
                    fontWeight: 'var(--font-weight-medium)',
                    borderRadius: 'var(--radius-md)',
                    transition: 'background-color var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  {link.name}
                </Link>
              ))}
              <div style={{ marginTop: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-medium)' }}>Theme</span>
                  <ThemeSwitcher />
                </div>
                <Link
                  to="/login"
                  className="marketing-btn marketing-btn-ghost"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ width: '100%' }}
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="marketing-btn marketing-btn-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ width: '100%' }}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default MarketingNav;

