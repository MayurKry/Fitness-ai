import { useEffect } from 'react';
import {
    Apple,
    Target,
    Calendar,
    BarChart3,
    Zap,
    Smartphone,
    Camera,
    Bell,
    Users,
    Lock,
    Cloud,
    TrendingUp,
} from 'lucide-react';
import MarketingLayout from '../../layouts/MarketingLayout';
import FeatureCard from '../../components/marketing/FeatureCard';
import '../../styles/marketing.css';

const FeaturesPage = () => {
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

    const coreFeatures = [
        {
            icon: <Apple size={32} />,
            title: 'Smart Nutrition Tracking',
            description: 'AI-powered food logging with barcode scanning and instant macro calculations.',
        },
        {
            icon: <Target size={32} />,
            title: 'Personalized Goals',
            description: 'Set custom fitness goals and get tailored recommendations for your journey.',
        },
        {
            icon: <Calendar size={32} />,
            title: 'Workout Planning',
            description: 'Create and track workout routines with exercise libraries and progress tracking.',
        },
        {
            icon: <BarChart3 size={32} />,
            title: 'Progress Analytics',
            description: 'Visualize your journey with detailed charts, trends, and insights.',
        },
        {
            icon: <Zap size={32} />,
            title: 'Habit Building',
            description: 'Build lasting habits with streaks, reminders, and motivational insights.',
        },
        {
            icon: <Smartphone size={32} />,
            title: 'Cross-Platform Sync',
            description: 'Access your data anywhere with seamless cloud synchronization.',
        },
    ];

    const additionalFeatures = [
        {
            icon: <Camera size={24} />,
            title: 'Photo Progress',
            description: 'Track visual changes with before/after photo comparisons.',
        },
        {
            icon: <Bell size={24} />,
            title: 'Smart Reminders',
            description: 'Never miss a meal or workout with intelligent notifications.',
        },
        {
            icon: <Users size={24} />,
            title: 'Community Support',
            description: 'Connect with like-minded individuals on similar journeys.',
        },
        {
            icon: <Lock size={24} />,
            title: 'Privacy First',
            description: 'Your data is encrypted and never shared without permission.',
        },
        {
            icon: <Cloud size={24} />,
            title: 'Cloud Backup',
            description: 'Automatic backups ensure your data is always safe.',
        },
        {
            icon: <TrendingUp size={24} />,
            title: 'AI Insights',
            description: 'Get personalized recommendations based on your progress.',
        },
    ];

    const detailedFeatures = [
        {
            title: 'Comprehensive Nutrition Database',
            description:
                'Access millions of foods with detailed nutritional information. Our AI-powered search makes logging meals faster than ever. Scan barcodes, search by name, or create custom recipes.',
            benefits: [
                'Barcode scanner for instant food logging',
                'Custom recipe builder with macro calculations',
                'Meal planning and prep suggestions',
                'Restaurant menu integration',
            ],
        },
        {
            title: 'Advanced Workout Tracking',
            description:
                'Plan, track, and optimize your workouts with our comprehensive exercise library. Track sets, reps, weight, and rest times. Get AI-powered suggestions for progressive overload.',
            benefits: [
                '1000+ exercises with video demonstrations',
                'Custom workout builder',
                'Rest timer and interval training',
                'Strength progression tracking',
            ],
        },
        {
            title: 'Powerful Analytics Dashboard',
            description:
                'Visualize your progress with beautiful charts and insights. Track weight, body measurements, macros, calories, and workout volume over time.',
            benefits: [
                'Weight and measurement trends',
                'Macro and calorie breakdowns',
                'Workout volume and frequency analysis',
                'Goal progress tracking',
            ],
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
                }}
            >
                <div className="marketing-container">
                    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                        <h1 className="marketing-heading-1 animate-fade-in-up" style={{ marginBottom: 'var(--space-6)' }}>
                            Powerful Features for Your{' '}
                            <span className="text-gradient">Fitness Success</span>
                        </h1>
                        <p className="marketing-body-lg animate-fade-in-up animate-delay-100">
                            Everything you need to track, plan, and achieve your fitness goals in one comprehensive platform.
                        </p>
                    </div>
                </div>
            </section>

            {/* Core Features */}
            <section className="marketing-section-lg">
                <div className="marketing-container">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <h2 className="marketing-heading-2 scroll-animate" style={{ marginBottom: 'var(--space-4)' }}>
                            Core Features
                        </h2>
                        <p className="marketing-body-lg scroll-animate animate-delay-100">
                            The essential tools you need to succeed
                        </p>
                    </div>

                    <div className="marketing-grid marketing-grid-3">
                        {coreFeatures.map((feature, index) => (
                            <FeatureCard
                                key={index}
                                icon={feature.icon}
                                title={feature.title}
                                description={feature.description}
                                delay={index * 100}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Features */}
            <section className="marketing-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                <div className="marketing-container">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
                        {detailedFeatures.map((feature, index) => (
                            <div
                                key={index}
                                className="scroll-animate"
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr',
                                    gap: 'var(--space-8)',
                                    alignItems: 'center',
                                }}
                            >
                                <div>
                                    <h3 className="marketing-heading-2" style={{ marginBottom: 'var(--space-4)' }}>
                                        {feature.title}
                                    </h3>
                                    <p className="marketing-body-lg" style={{ marginBottom: 'var(--space-6)' }}>
                                        {feature.description}
                                    </p>
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                                        {feature.benefits.map((benefit, i) => (
                                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                                <div
                                                    style={{
                                                        width: '24px',
                                                        height: '24px',
                                                        borderRadius: 'var(--radius-full)',
                                                        background: 'var(--gradient-primary)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <span style={{ color: 'white', fontSize: '12px' }}>✓</span>
                                                </div>
                                                <span className="marketing-body">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Additional Features */}
            <section className="marketing-section-lg">
                <div className="marketing-container">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
                        <h2 className="marketing-heading-2 scroll-animate" style={{ marginBottom: 'var(--space-4)' }}>
                            And Much More
                        </h2>
                        <p className="marketing-body-lg scroll-animate animate-delay-100">
                            Additional features to enhance your experience
                        </p>
                    </div>

                    <div className="marketing-grid marketing-grid-3">
                        {additionalFeatures.map((feature, index) => (
                            <FeatureCard
                                key={index}
                                icon={feature.icon}
                                title={feature.title}
                                description={feature.description}
                                delay={index * 100}
                            />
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
                            Ready to Experience All Features?
                        </h2>
                        <p
                            className="marketing-body-lg scroll-animate animate-delay-100"
                            style={{ marginBottom: 'var(--space-8)', color: 'rgba(255, 255, 255, 0.9)' }}
                        >
                            Start your free account today and unlock all the tools you need to succeed.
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

export default FeaturesPage;
