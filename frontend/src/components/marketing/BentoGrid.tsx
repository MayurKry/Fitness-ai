import type { ReactNode } from 'react';
import '../../styles/marketing.css';

interface BentoGridProps {
    children: ReactNode;
    className?: string;
}

interface BentoGridCardProps {
    size?: '1x1' | '2x1' | '1x2' | '2x2';
    icon?: ReactNode;
    emoji?: string;
    title: string;
    description: string;
    variant?: 'primary' | 'secondary' | 'accent' | 'purple';
    featured?: boolean;
    className?: string;
    visual?: ReactNode;
}

export const BentoGrid = ({ children, className = '' }: BentoGridProps) => {
    return (
        <div className={`bento-grid ${className}`}>
            {children}
        </div>
    );
};

export const BentoGridCard = ({
    size = '1x1',
    icon,
    emoji,
    title,
    description,
    variant = 'primary',
    featured = false,
    className = '',
    visual,
}: BentoGridCardProps) => {
    const sizeClass = `bento-card-${size}`;
    const featuredClass = featured ? 'bento-card-featured' : '';

    return (
        <div className={`bento-card ${sizeClass} ${featuredClass} ${className}`}>
            {/* Icon or Emoji */}
            {(icon || emoji) && (
                <div className={`bento-icon bento-icon-${variant}`}>
                    {emoji ? <span>{emoji}</span> : icon}
                </div>
            )}

            {/* Content */}
            <div style={{ flex: 1 }}>
                <h3 className="bento-title">{title}</h3>
                <p className="bento-description">{description}</p>
            </div>

            {/* Optional Visual Element */}
            {visual && (
                <div className={`bento-visual ${size === '2x2' ? 'bento-visual-lg' : ''}`}>
                    {visual}
                </div>
            )}
        </div>
    );
};

export default BentoGrid;
