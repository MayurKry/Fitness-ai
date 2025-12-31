import { useEffect } from 'react';
import { Heart, Target, Users, Zap } from 'lucide-react';
import MarketingLayout from '../../layouts/MarketingLayout';
import '../../styles/marketing.css';

const AboutPage = () => {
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

    const values = [
        {
            icon: <Heart size={32} />,
            title: 'User-Centric',
            description: 'We put your needs first, designing every feature with your success in mind.',
        },
        {
            icon: <Target size={32} />,
            title: 'Results-Driven',
            description: 'We focus on what works, using data and science to help you achieve real results.',
        },
        {
            icon: <Zap size={32} />,
            title: 'Innovation',
            description: 'We leverage cutting-edge AI technology to make fitness tracking smarter and easier.',
        },
        {
            icon: <Users size={32} />,
            title: 'Community',
            description: 'We believe in the power of support and connection on your fitness journey.',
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
                            Our Mission: <span className="text-gradient">Empower Your Fitness Journey</span>
                        </h1>
                        <p className="marketing-body-lg animate-fade-in-up animate-delay-100">
                            We're building the most comprehensive, user-friendly fitness tracking platform to help millions achieve their health goals.
                        </p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="marketing-section-lg">
                <div className="marketing-container marketing-container-narrow">
                    <div className="scroll-animate">
                        <h2 className="marketing-heading-2" style={{ marginBottom: 'var(--space-6)', textAlign: 'center' }}>
                            Our Story
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                            <p className="marketing-body-lg">
                                Fitness AI was born from a simple frustration: existing fitness apps were either too complicated, too expensive, or lacked the features serious fitness enthusiasts needed.
                            </p>
                            <p className="marketing-body-lg">
                                We set out to create something different - a platform that combines powerful features with an intuitive interface, making it accessible to everyone from beginners to advanced athletes.
                            </p>
                            <p className="marketing-body-lg">
                                Today, we're proud to serve thousands of users worldwide, helping them track their nutrition, plan their workouts, and achieve their fitness goals. And we're just getting started.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="marketing-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                <div className="marketing-container">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <h2 className="marketing-heading-2 scroll-animate" style={{ marginBottom: 'var(--space-4)' }}>
                            Our Values
                        </h2>
                        <p className="marketing-body-lg scroll-animate animate-delay-100">
                            The principles that guide everything we do
                        </p>
                    </div>

                    <div className="marketing-grid marketing-grid-2">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="marketing-card scroll-animate"
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <div
                                    style={{
                                        width: '64px',
                                        height: '64px',
                                        marginBottom: 'var(--space-4)',
                                        background: 'var(--gradient-overlay)',
                                        borderRadius: 'var(--radius-xl)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--color-primary)',
                                    }}
                                >
                                    {value.icon}
                                </div>
                                <h3 className="marketing-heading-3" style={{ marginBottom: 'var(--space-3)' }}>
                                    {value.title}
                                </h3>
                                <p className="marketing-body">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section className="marketing-section-lg">
                <div className="marketing-container marketing-container-narrow">
                    <div className="scroll-animate" style={{ textAlign: 'center' }}>
                        <h2 className="marketing-heading-2" style={{ marginBottom: 'var(--space-6)' }}>
                            Our Vision
                        </h2>
                        <p className="marketing-body-lg" style={{ marginBottom: 'var(--space-6)' }}>
                            We envision a world where everyone has access to the tools and knowledge they need to live healthier, happier lives. Where tracking your fitness isn't a chore, but an empowering part of your daily routine.
                        </p>
                        <p className="marketing-body-lg">
                            Through continuous innovation and a deep commitment to our users, we're working to make that vision a reality - one workout, one meal, one goal at a time.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="marketing-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                <div className="marketing-container">
                    <div className="marketing-grid marketing-grid-4">
                        {[
                            { value: '10,000+', label: 'Active Users' },
                            { value: '500K+', label: 'Meals Tracked' },
                            { value: '1M+', label: 'Workouts Logged' },
                            { value: '50K+', label: 'lbs Lost' },
                        ].map((stat, index) => (
                            <div key={index} className="scroll-animate" style={{ textAlign: 'center', animationDelay: `${index * 100}ms` }}>
                                <div className="marketing-heading-2 text-gradient" style={{ marginBottom: 'var(--space-2)' }}>
                                    {stat.value}
                                </div>
                                <div className="marketing-body">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section
                className="marketing-section-lg"
                style={{
                    background: 'var(--gradient-primary)',
                    color: 'white',
                }}
            >
                <div className="marketing-container">
                    <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
                        <h2
                            className="marketing-heading-2 scroll-animate"
                            style={{ marginBottom: 'var(--space-4)', color: 'white' }}
                        >
                            Join Our Community
                        </h2>
                        <p
                            className="marketing-body-lg scroll-animate animate-delay-100"
                            style={{ marginBottom: 'var(--space-8)', color: 'rgba(255, 255, 255, 0.9)' }}
                        >
                            Be part of a growing community of fitness enthusiasts achieving their goals together.
                        </p>
                        <a
                            href="/signup"
                            className="marketing-btn marketing-btn-lg scroll-animate animate-delay-200"
                            style={{
                                backgroundColor: 'white',
                                color: 'var(--color-primary)',
                            }}
                        >
                            Get Started Free
                        </a>
                    </div>
                </div>
            </section>
        </MarketingLayout>
    );
};

export default AboutPage;
