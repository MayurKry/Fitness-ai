import { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import MarketingLayout from '../../layouts/MarketingLayout';
import '../../styles/marketing.css';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        document.querySelectorAll('.scroll-animate').forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });

            // Reset success message after 5 seconds
            setTimeout(() => setSubmitStatus('idle'), 5000);
        }, 1500);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const contactInfo = [
        {
            icon: <Mail size={24} />,
            title: 'Email',
            content: 'support@fitnessai.com',
            link: 'mailto:support@fitnessai.com',
        },
        {
            icon: <Phone size={24} />,
            title: 'Phone',
            content: '+1 (555) 123-4567',
            link: 'tel:+15551234567',
        },
        {
            icon: <MapPin size={24} />,
            title: 'Office',
            content: 'San Francisco, CA',
            link: null,
        },
    ];

    const faqs = [
        {
            question: 'How do I get started?',
            answer: 'Simply sign up for a free account and start tracking your meals and workouts immediately. No credit card required!',
        },
        {
            question: 'Is Fitness Calorie AI really free?',
            answer: 'Yes! Our core features are completely free forever. We may introduce premium features in the future, but the essential tracking tools will always be free.',
        },
        {
            question: 'Can I use Fitness Calorie AI on mobile?',
            answer: 'Absolutely! Fitness AI is a web-based platform that works seamlessly on all devices - desktop, tablet, and mobile.',
        },
        {
            question: 'How do I cancel my account?',
            answer: 'You can delete your account anytime from the settings page. All your data will be permanently removed.',
        },
    ];

    return (
        <MarketingLayout>
            {/* Hero Section */}
            <section
                className="marketing-section-lg"
                style={{
                    background: 'var(--gradient-hero)',
                }}
            >
                <div className="marketing-container">
                    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                        <h1 className="marketing-heading-1 animate-fade-in-up" style={{ marginBottom: 'var(--space-6)' }}>
                            Get in <span className="text-gradient">Touch</span>
                        </h1>
                        <p className="marketing-body-lg animate-fade-in-up animate-delay-100">
                            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Form & Info Section */}
            <section className="marketing-section-lg">
                <div className="marketing-container">
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr',
                            gap: 'var(--space-12)',
                        }}
                        className="contact-grid"
                    >
                        {/* Contact Form */}
                        <div className="scroll-animate">
                            <h2 className="marketing-heading-2" style={{ marginBottom: 'var(--space-6)' }}>
                                Send us a Message
                            </h2>

                            {submitStatus === 'success' && (
                                <div
                                    style={{
                                        padding: 'var(--space-4)',
                                        backgroundColor: '#D1FAE5',
                                        border: '1px solid #10B981',
                                        borderRadius: 'var(--radius-md)',
                                        marginBottom: 'var(--space-6)',
                                        color: '#065F46',
                                    }}
                                >
                                    Thank you for your message! We'll get back to you within 24 hours.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="marketing-body"
                                        style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-weight-medium)' }}
                                    >
                                        Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: 'var(--space-3)',
                                            border: '1px solid var(--color-border-medium)',
                                            borderRadius: 'var(--radius-md)',
                                            fontSize: 'var(--font-size-base)',
                                            fontFamily: 'var(--font-primary)',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="marketing-body"
                                        style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-weight-medium)' }}
                                    >
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: 'var(--space-3)',
                                            border: '1px solid var(--color-border-medium)',
                                            borderRadius: 'var(--radius-md)',
                                            fontSize: 'var(--font-size-base)',
                                            fontFamily: 'var(--font-primary)',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="subject"
                                        className="marketing-body"
                                        style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-weight-medium)' }}
                                    >
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: 'var(--space-3)',
                                            border: '1px solid var(--color-border-medium)',
                                            borderRadius: 'var(--radius-md)',
                                            fontSize: 'var(--font-size-base)',
                                            fontFamily: 'var(--font-primary)',
                                        }}
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="marketing-body"
                                        style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-weight-medium)' }}
                                    >
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        style={{
                                            width: '100%',
                                            padding: 'var(--space-3)',
                                            border: '1px solid var(--color-border-medium)',
                                            borderRadius: 'var(--radius-md)',
                                            fontSize: 'var(--font-size-base)',
                                            fontFamily: 'var(--font-primary)',
                                            resize: 'vertical',
                                        }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="marketing-btn marketing-btn-primary marketing-btn-lg"
                                    disabled={isSubmitting}
                                    style={{
                                        opacity: isSubmitting ? 0.7 : 1,
                                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                    }}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={20} />
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h2 className="marketing-heading-2 scroll-animate" style={{ marginBottom: 'var(--space-6)' }}>
                                Contact Information
                            </h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                                {contactInfo.map((info, index) => (
                                    <div
                                        key={index}
                                        className="scroll-animate"
                                        style={{
                                            animationDelay: `${index * 100}ms`,
                                        }}
                                    >
                                        {info.link ? (
                                            <a
                                                href={info.link}
                                                style={{
                                                    display: 'flex',
                                                    gap: 'var(--space-4)',
                                                    padding: 'var(--space-4)',
                                                    border: '1px solid var(--color-border-light)',
                                                    borderRadius: 'var(--radius-lg)',
                                                    textDecoration: 'none',
                                                    color: 'inherit',
                                                    transition: 'all var(--transition-base)',
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.borderColor = 'var(--color-primary)';
                                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.borderColor = 'var(--color-border-light)';
                                                    e.currentTarget.style.transform = 'translateY(0)';
                                                    e.currentTarget.style.boxShadow = 'none';
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        width: '48px',
                                                        height: '48px',
                                                        background: 'var(--gradient-overlay)',
                                                        borderRadius: 'var(--radius-lg)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'var(--color-primary)',
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    {info.icon}
                                                </div>
                                                <div>
                                                    <div className="marketing-heading-4" style={{ marginBottom: 'var(--space-1)' }}>
                                                        {info.title}
                                                    </div>
                                                    <div className="marketing-body">{info.content}</div>
                                                </div>
                                            </a>
                                        ) : (
                                            <div
                                                style={{
                                                    display: 'flex',
                                                    gap: 'var(--space-4)',
                                                    padding: 'var(--space-4)',
                                                    border: '1px solid var(--color-border-light)',
                                                    borderRadius: 'var(--radius-lg)',
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        width: '48px',
                                                        height: '48px',
                                                        background: 'var(--gradient-overlay)',
                                                        borderRadius: 'var(--radius-lg)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'var(--color-primary)',
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    {info.icon}
                                                </div>
                                                <div>
                                                    <div className="marketing-heading-4" style={{ marginBottom: 'var(--space-1)' }}>
                                                        {info.title}
                                                    </div>
                                                    <div className="marketing-body">{info.content}</div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div
                                className="scroll-animate"
                                style={{
                                    marginTop: 'var(--space-8)',
                                    padding: 'var(--space-6)',
                                    background: 'var(--gradient-overlay)',
                                    borderRadius: 'var(--radius-xl)',
                                }}
                            >
                                <h3 className="marketing-heading-4" style={{ marginBottom: 'var(--space-3)' }}>
                                    Response Time
                                </h3>
                                <p className="marketing-body">
                                    We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call us directly.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="marketing-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                <div className="marketing-container marketing-container-narrow">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <h2 className="marketing-heading-2 scroll-animate" style={{ marginBottom: 'var(--space-4)' }}>
                            Frequently Asked Questions
                        </h2>
                        <p className="marketing-body-lg scroll-animate animate-delay-100">
                            Quick answers to common questions
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="marketing-card scroll-animate"
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <h3 className="marketing-heading-4" style={{ marginBottom: 'var(--space-3)' }}>
                                    {faq.question}
                                </h3>
                                <p className="marketing-body">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`
        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1.5fr 1fr !important;
          }
        }
      `}</style>
        </MarketingLayout>
    );
};

export default ContactPage;
