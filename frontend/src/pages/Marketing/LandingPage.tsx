import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    CheckCircle2,
    Star,
} from 'lucide-react';
import MarketingLayout from '../../layouts/MarketingLayout';
import { BentoGrid, BentoGridCard } from '../../components/marketing/BentoGrid';
import '../../styles/marketing.css';

const LandingPage = () => {
    useEffect(() => {
        // Scroll animation observer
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

    const stats = [
        { value: '10,000+', label: 'Active Users' },
        { value: '500K+', label: 'Meals Tracked' },
        { value: '1M+', label: 'Workouts Logged' },
        { value: '50K+', label: 'lbs Lost' },
    ];

    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Fitness Enthusiast',
            content: 'Fitness AI has completely transformed how I approach my fitness goals. The AI nutrition tracking is a game-changer!',
            rating: 5,
        },
        {
            name: 'Mike Chen',
            role: 'Weight Loss Journey',
            content: "Lost 30 lbs in 4 months! The habit tracking keeps me accountable and motivated every single day.",
            rating: 5,
        },
        {
            name: 'Emily Rodriguez',
            role: 'Muscle Building',
            content: 'The workout planning feature is incredible. I can see my progress clearly and stay on track with my goals.',
            rating: 5,
        },
    ];

    const howItWorks = [
        {
            step: '1',
            title: 'Set Your Goals',
            description: 'Tell us about your fitness objectives - weight loss, muscle gain, or maintenance.',
        },
        {
            step: '2',
            title: 'Track Your Progress',
            description: 'Log meals, workouts, and habits with our easy-to-use interface.',
        },
        {
            step: '3',
            title: 'Achieve Results',
            description: 'Watch your transformation with data-driven insights and personalized recommendations.',
        },
    ];

    return (
        <MarketingLayout>
            {/* Hero Section */}
            <section
                className="marketing-section-lg"
                style={{
                    background: 'var(--gradient-hero)',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Gradient Overlay */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'var(--gradient-overlay)',
                        pointerEvents: 'none',
                    }}
                />

                {/* Floating Visual Elements */}
                <div className="floating-element floating-element-1 floating-emoji" style={{ top: '15%', left: '8%' }}>
                    🍎
                </div>
                <div className="floating-element floating-element-2 floating-emoji-lg" style={{ top: '25%', right: '10%' }}>
                    💪
                </div>
                <div className="floating-element floating-element-3 floating-emoji" style={{ bottom: '20%', left: '12%' }}>
                    🏃
                </div>
                <div className="floating-element floating-element-4 floating-emoji-sm" style={{ top: '60%', right: '15%' }}>
                    ⚡
                </div>
                <div className="floating-element floating-element-1 floating-emoji-sm" style={{ top: '10%', right: '25%' }}>
                    🎯
                </div>
                <div className="floating-element floating-element-3 floating-emoji-sm" style={{ bottom: '30%', right: '8%' }}>
                    ❤️
                </div>

                {/* Glow Effects */}
                <div
                    className="glow-circle glow-circle-primary"
                    style={{ width: 400, height: 400, top: '-10%', left: '-5%' }}
                />
                <div
                    className="glow-circle glow-circle-secondary"
                    style={{ width: 300, height: 300, bottom: '-5%', right: '-5%' }}
                />
                <div className="marketing-container" style={{ position: 'relative', zIndex: 1 }}>
                    <div
                        style={{
                            maxWidth: '800px',
                            margin: '0 auto',
                            textAlign: 'center',
                        }}
                    >
                        <h1 className="marketing-heading-1 animate-fade-in-up" style={{ marginBottom: 'var(--space-6)' }}>
                            Transform Your Fitness Journey with{' '}
                            <span className="text-gradient">AI-Powered Tracking</span>
                        </h1>
                        <p className="marketing-body-lg animate-fade-in-up animate-delay-100" style={{ marginBottom: 'var(--space-8)' }}>
                            Track calories, plan workouts, and build lasting habits. Your complete fitness companion for achieving real results.
                        </p>
                        <div
                            className="animate-fade-in-up animate-delay-200"
                            style={{
                                display: 'flex',
                                gap: 'var(--space-4)',
                                justifyContent: 'center',
                                flexWrap: 'wrap',
                            }}
                        >
                            <Link to="/signup" className="marketing-btn marketing-btn-primary marketing-btn-lg">
                                Start Free <ArrowRight size={20} />
                            </Link>
                            <Link to="/features" className="marketing-btn marketing-btn-secondary marketing-btn-lg">
                                Learn More
                            </Link>
                        </div>

                        {/* Stats Preview */}
                        <div
                            className="marketing-grid marketing-grid-4 animate-fade-in-up animate-delay-300"
                            style={{ marginTop: 'var(--space-16)' }}
                        >
                            {stats.map((stat, index) => (
                                <div key={index} style={{ textAlign: 'center' }}>
                                    <div
                                        className="marketing-heading-2 text-gradient"
                                        style={{ marginBottom: 'var(--space-2)' }}
                                    >
                                        {stat.value}
                                    </div>
                                    <div className="marketing-body-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section - Bento Grid */}
            <section className="marketing-section-lg" style={{ position: 'relative' }}>
                {/* Background Glow Effects */}
                <div
                    className="glow-circle glow-circle-primary"
                    style={{ width: 300, height: 300, top: '10%', left: '-5%' }}
                />
                <div
                    className="glow-circle glow-circle-secondary"
                    style={{ width: 200, height: 200, bottom: '20%', right: '-3%' }}
                />

                <div className="marketing-container">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <span className="stats-badge" style={{ marginBottom: 'var(--space-4)', display: 'inline-flex' }}>
                            ✨ All-in-One Fitness Platform
                        </span>
                        <h2 className="marketing-heading-2 scroll-animate" style={{ marginBottom: 'var(--space-4)' }}>
                            Everything You Need to <span className="text-gradient">Succeed</span>
                        </h2>
                        <p className="marketing-body-lg scroll-animate animate-delay-100" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            Powerful features designed to help you reach your fitness goals faster and smarter.
                        </p>
                    </div>

                    <BentoGrid>
                        <BentoGridCard
                            size="1x1"
                            emoji="🍎"
                            title="Smart Nutrition"
                            description="AI-powered food logging with barcode scanning and instant macro calculations."
                            variant="primary"
                            featured
                        />

                        <BentoGridCard
                            size="1x1"
                            emoji="🎯"
                            title="Custom Goals"
                            description="Set personalized fitness goals and get tailored recommendations."
                            variant="secondary"
                        />

                        <BentoGridCard
                            size="1x1"
                            emoji="📅"
                            title="Workout Planning"
                            description="Create and track workout routines with progress monitoring."
                            variant="accent"
                        />

                        <BentoGridCard
                            size="1x1"
                            emoji="📊"
                            title="Progress Analytics"
                            description="Visualize your journey with detailed charts, trends, and insights."
                            variant="purple"
                        />

                        <BentoGridCard
                            size="1x1"
                            emoji="💪"
                            title="Exercise Library"
                            description="Access hundreds of exercises with video guides and tips."
                            variant="secondary"
                        />

                        <BentoGridCard
                            size="1x1"
                            emoji="📱"
                            title="Cross-Platform"
                            description="Access your data anywhere with seamless cloud sync."
                            variant="primary"
                        />
                    </BentoGrid>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="marketing-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                <div className="marketing-container">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <h2 className="marketing-heading-2 scroll-animate" style={{ marginBottom: 'var(--space-4)' }}>
                            How It Works
                        </h2>
                        <p className="marketing-body-lg scroll-animate animate-delay-100">
                            Get started in three simple steps
                        </p>
                    </div>

                    <div className="marketing-grid marketing-grid-3">
                        {howItWorks.map((item, index) => (
                            <div
                                key={index}
                                className="scroll-animate"
                                style={{
                                    textAlign: 'center',
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <div
                                    style={{
                                        width: '80px',
                                        height: '80px',
                                        margin: '0 auto var(--space-4)',
                                        background: 'var(--gradient-primary)',
                                        borderRadius: 'var(--radius-full)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 'var(--font-size-3xl)',
                                        fontWeight: 'var(--font-weight-bold)',
                                        color: 'white',
                                    }}
                                >
                                    {item.step}
                                </div>
                                <h3 className="marketing-heading-3" style={{ marginBottom: 'var(--space-3)' }}>
                                    {item.title}
                                </h3>
                                <p className="marketing-body">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="marketing-section-lg">
                <div className="marketing-container">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <h2 className="marketing-heading-2 scroll-animate" style={{ marginBottom: 'var(--space-4)' }}>
                            Loved by Thousands
                        </h2>
                        <p className="marketing-body-lg scroll-animate animate-delay-100">
                            See what our community has to say
                        </p>
                    </div>

                    <div className="marketing-grid marketing-grid-3">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="marketing-card scroll-animate"
                                style={{
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <div style={{ display: 'flex', gap: 'var(--space-1)', marginBottom: 'var(--space-4)' }}>
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                                    ))}
                                </div>
                                <p className="marketing-body" style={{ marginBottom: 'var(--space-4)' }}>
                                    "{testimonial.content}"
                                </p>
                                <div>
                                    <div className="marketing-heading-4" style={{ marginBottom: 'var(--space-1)' }}>
                                        {testimonial.name}
                                    </div>
                                    <div className="marketing-body-sm">{testimonial.role}</div>
                                </div>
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
                            Ready to Start Your Journey?
                        </h2>
                        <p
                            className="marketing-body-lg scroll-animate animate-delay-100"
                            style={{ marginBottom: 'var(--space-8)', color: 'rgba(255, 255, 255, 0.9)' }}
                        >
                            Join thousands of users who are already transforming their lives. Start tracking today - it's completely free!
                        </p>
                        <div
                            className="scroll-animate animate-delay-200"
                            style={{
                                display: 'flex',
                                gap: 'var(--space-4)',
                                justifyContent: 'center',
                                flexWrap: 'wrap',
                            }}
                        >
                            <Link
                                to="/signup"
                                className="marketing-btn marketing-btn-lg"
                                style={{
                                    backgroundColor: 'white',
                                    color: 'var(--color-primary)',
                                }}
                            >
                                Get Started Free <ArrowRight size={20} />
                            </Link>
                        </div>
                        <div
                            className="scroll-animate animate-delay-300"
                            style={{
                                marginTop: 'var(--space-6)',
                                display: 'flex',
                                gap: 'var(--space-6)',
                                justifyContent: 'center',
                                flexWrap: 'wrap',
                                fontSize: 'var(--font-size-sm)',
                                color: 'rgba(255, 255, 255, 0.8)',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                <CheckCircle2 size={16} />
                                <span>No credit card required</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                <CheckCircle2 size={16} />
                                <span>Free forever</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                <CheckCircle2 size={16} />
                                <span>Cancel anytime</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </MarketingLayout>
    );
};

export default LandingPage;
