import { type ReactNode } from 'react';
import MarketingNav from '../components/marketing/MarketingNav';
import MarketingFooter from '../components/marketing/MarketingFooter';
import '../styles/marketing.css';

interface MarketingLayoutProps {
    children: ReactNode;
}

const MarketingLayout = ({ children }: MarketingLayoutProps) => {
    return (
        <div className="marketing-page">
            <MarketingNav />
            <main style={{ marginTop: '72px' }}>{children}</main>
            <MarketingFooter />
        </div>
    );
};

export default MarketingLayout;
