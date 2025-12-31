import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Zap } from 'lucide-react';
import '../../styles/marketing.css';

const MarketingFooter = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        Product: [
            { name: 'Features', path: '/features' },
            { name: 'Pricing', path: '#' },
            { name: 'FAQ', path: '#' },
        ],
        Company: [
            { name: 'About', path: '/about' },
            { name: 'Blog', path: '#' },
            { name: 'Careers', path: '#' },
        ],
        Resources: [
            { name: 'Help Center', path: '#' },
            { name: 'Contact', path: '/contact' },
            { name: 'Privacy', path: '#' },
        ],
    };

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
    ];

    return (
        <footer
            style={{
                backgroundColor: 'var(--color-bg-secondary)',
                borderTop: '1px solid var(--color-border-light)',
                paddingTop: 'var(--space-16)',
                paddingBottom: 'var(--space-8)',
            }}
        >
            <div className="marketing-container">
                {/* Main Footer Content */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(1, 1fr)',
                        gap: 'var(--space-8)',
                        marginBottom: 'var(--space-12)',
                    }}
                    className="footer-grid"
                >
                    {/* Brand Column */}
                    <div>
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
                                marginBottom: 'var(--space-4)',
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
                        <p className="marketing-body" style={{ marginBottom: 'var(--space-4)', maxWidth: '300px' }}>
                            Transform your fitness journey with AI-powered nutrition tracking and smart workout planning.
                        </p>
                        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--color-border-light)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--color-text-secondary)',
                                        transition: 'all var(--transition-base)',
                                        textDecoration: 'none',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = 'var(--color-primary)';
                                        e.currentTarget.style.color = 'var(--color-primary)';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = 'var(--color-border-light)';
                                        e.currentTarget.style.color = 'var(--color-text-secondary)';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }}
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4
                                style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: 'var(--font-size-base)',
                                    fontWeight: 'var(--font-weight-semibold)',
                                    color: 'var(--color-text-primary)',
                                    marginBottom: 'var(--space-4)',
                                }}
                            >
                                {category}
                            </h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {links.map((link) => (
                                    <li key={link.name} style={{ marginBottom: 'var(--space-3)' }}>
                                        <Link
                                            to={link.path}
                                            className="marketing-body"
                                            style={{
                                                textDecoration: 'none',
                                                transition: 'color var(--transition-fast)',
                                            }}
                                            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
                                            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-secondary)')}
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Newsletter Column */}
                    <div>
                        <h4
                            style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: 'var(--font-size-base)',
                                fontWeight: 'var(--font-weight-semibold)',
                                color: 'var(--color-text-primary)',
                                marginBottom: 'var(--space-4)',
                            }}
                        >
                            Stay Updated
                        </h4>
                        <p className="marketing-body-sm" style={{ marginBottom: 'var(--space-4)' }}>
                            Get fitness tips and product updates delivered to your inbox.
                        </p>
                        <form
                            style={{
                                display: 'flex',
                                gap: 'var(--space-2)',
                            }}
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert('Newsletter signup coming soon!');
                            }}
                        >
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                                style={{
                                    flex: 1,
                                    padding: 'var(--space-3)',
                                    border: '1px solid var(--color-border-medium)',
                                    backgroundColor: 'var(--color-bg-primary)',
                                    color: 'var(--color-text-primary)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: 'var(--font-size-sm)',
                                    fontFamily: 'var(--font-primary)',
                                }}
                            />
                            <button
                                type="submit"
                                style={{
                                    padding: 'var(--space-3)',
                                    background: 'var(--gradient-primary)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: 'var(--radius-md)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <Mail size={18} />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div
                    style={{
                        paddingTop: 'var(--space-8)',
                        borderTop: '1px solid var(--color-border-light)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--space-4)',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                    className="footer-bottom"
                >
                    <p className="marketing-body-sm" style={{ margin: 0 }}>
                        © {currentYear} Fitness Calorie AI. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
                        <Link
                            to="#"
                            className="marketing-body-sm"
                            style={{ textDecoration: 'none' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-tertiary)')}
                        >
                            Terms
                        </Link>
                        <Link
                            to="#"
                            className="marketing-body-sm"
                            style={{ textDecoration: 'none' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-tertiary)')}
                        >
                            Privacy
                        </Link>
                        <Link
                            to="#"
                            className="marketing-body-sm"
                            style={{ textDecoration: 'none' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-tertiary)')}
                        >
                            Cookies
                        </Link>
                    </div>
                </div>
            </div>

            <style>{`
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr 1fr 1.5fr !important;
          }
          .footer-bottom {
            flex-direction: row !important;
          }
        }
      `}</style>
        </footer>
    );
};

export default MarketingFooter;
