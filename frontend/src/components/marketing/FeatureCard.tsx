import { type ReactNode } from 'react';
import '../../styles/marketing.css';

interface FeatureCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    delay?: number;
}

const FeatureCard = ({ icon, title, description, delay = 0 }: FeatureCardProps) => {
    return (
        <div
            className="marketing-card scroll-animate"
            style={{
                textAlign: 'center',
                animationDelay: `${delay}ms`,
            }}
        >
            <div
                style={{
                    width: '64px',
                    height: '64px',
                    margin: '0 auto var(--space-4)',
                    background: 'var(--gradient-overlay)',
                    borderRadius: 'var(--radius-xl)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-primary)',
                }}
            >
                {icon}
            </div>
            <h3 className="marketing-heading-4" style={{ marginBottom: 'var(--space-3)' }}>
                {title}
            </h3>
            <p className="marketing-body">{description}</p>
        </div>
    );
};

export default FeatureCard;
