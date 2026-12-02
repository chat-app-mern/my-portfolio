import Footer from 'components/components/Footer/Footer';
import Header from 'components/components/Header/Header';
import { useEffect, useState } from 'react';

const MainLayout = ({ children }) => {
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setShowTop(window.scrollY > 450);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            {showTop && (
                <button
                    type="button"
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                    className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-xl bg-lightBlack/90 border border-primary/50 text-primary hover:bg-primary hover:text-white shadow-[0_8px_24px_rgba(255,60,60,0.25)] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <title>Scroll to top</title>
                        <path
                            d="M12 19V5M5 12L12 5L19 12"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            )}
        </div>
    );
};

export default MainLayout;
