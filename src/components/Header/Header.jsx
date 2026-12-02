import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { useSiteData } from 'components/context/SiteDataContext';

const Header = () => {
    const siteData = useSiteData();
    const router = useRouter();
    const pathname = router.pathname;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [scrollProgress, setScrollProgress] = useState(0);
    const { site, navigation } = siteData;

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : 'auto';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [mobileOpen]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setMobileOpen(false);
            }
        };
        if (mobileOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [mobileOpen]);

    useEffect(() => {
        if (pathname === '/contact-me') {
            setActiveSection('contact');
        } else if (pathname === '/') {
            setActiveSection('banner');
        } else {
            setActiveSection('');
        }
        setMobileOpen(false);
    }, [pathname]);

    const scrollToSection = (e, sectionId) => {
        if (router.pathname === '/') {
            e.preventDefault();
            const element = document.getElementById(sectionId);
            if (element) {
                const yOffset = -72;
                const y =
                    element.getBoundingClientRect().top +
                    window.pageYOffset +
                    yOffset;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        }
        setMobileOpen(false);
    };

    useEffect(() => {
        const sectionIds = navigation
            .filter((item) => !item.isPage)
            .map((item) => item.sectionId);

        const handleScroll = () => {
            const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress =
                docHeight > 0
                    ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
                    : 0;
            setScrollProgress(progress);

            if (pathname !== '/') return;

            let found = '';
            for (const sectionId of sectionIds) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 120 && rect.bottom > 120) {
                        found = sectionId;
                        break;
                    }
                }
            }
            if (found) {
                setActiveSection(found);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [pathname, navigation]);

    const isItemActive = (item) =>
        item.isPage
            ? pathname === item.href
            : pathname === '/' && activeSection === item.sectionId;

    const getLinkClass = (item, isMobile) => {
        const active = isItemActive(item);
        if (isMobile) {
            return `block w-full px-4 py-2.5 rounded-xl text-base font-semibold transition-all duration-200 ${
                active
                    ? 'bg-primary/15 text-primary border border-primary/40'
                    : 'text-lightGrey hover:text-white hover:bg-white/5'
            }`;
        }
        return `relative px-2.5 lg:px-3 py-1.5 rounded-lg text-sm lg:text-base font-semibold transition-all duration-200 ${
            active
                ? 'text-primary bg-primary/10'
                : 'text-grey hover:text-white hover:bg-white/5'
        }`;
    };

    const renderNavItems = (isMobile = false) =>
        navigation.map((item) => (
            <li key={item.sectionId}>
                {item.isPage ? (
                    <Link
                        href={item.href}
                        className={getLinkClass(item, isMobile)}
                        onClick={
                            isMobile ? () => setMobileOpen(false) : undefined
                        }
                    >
                        {item.label}
                    </Link>
                ) : (
                    <a
                        href={item.href}
                        onClick={(e) => scrollToSection(e, item.sectionId)}
                        className={getLinkClass(item, isMobile)}
                    >
                        {item.label}
                    </a>
                )}
            </li>
        ));

    return (
        <div className="relative z-30 h-[72px]">
            <header className="bg-black/85 backdrop-blur-md border-b border-white/[0.08] fixed top-0 left-0 w-full z-30">
                <div
                    className="h-[2px] bg-primary transition-[width] duration-150 ease-out"
                    style={{ width: `${scrollProgress}%` }}
                />
                <div className="container">
                    <div className="flex justify-between items-center h-[70px]">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2.5 min-h-[48px] group"
                        >
                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 text-primary font-black text-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                {site.brandInitials}
                            </span>
                            <span className="hidden sm:inline-block text-white font-bold text-lg tracking-tight group-hover:text-primary transition-colors">
                                {site.name}
                            </span>
                        </Link>

                        <div className="flex items-center gap-3 md:gap-4">
                            {/* Desktop nav */}
                            <nav className="hidden md:block">
                                <ul className="flex gap-1 lg:gap-3 items-center">
                                    {renderNavItems(false)}
                                </ul>
                            </nav>

                            {/* Hamburger */}
                            <button
                                type="button"
                                onClick={() => setMobileOpen(true)}
                                className="md:hidden text-grey hover:text-white min-h-[44px] min-w-[44px] rounded-xl border border-white/10 bg-lightBlack flex items-center justify-center transition-colors"
                                aria-label="Open menu"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <title>Open menu</title>
                                    <path
                                        d="M4 6H20M4 12H20M4 18H20"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile drawer & backdrop */}
            {mobileOpen && (
                <div className="fixed inset-0 z-40 md:hidden">
                    <button
                        type="button"
                        aria-label="Close navigation overlay"
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm w-full h-full cursor-default"
                    />
                    <aside
                        aria-label="Mobile navigation drawer"
                        className="fixed top-0 bottom-0 right-0 h-[100dvh] max-h-screen w-[280px] max-w-[85vw] bg-[#141414] border-l border-white/10 shadow-2xl animate-slideIn flex flex-col overflow-hidden"
                    >
                        <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-white/10">
                            <span className="text-primary font-black text-2xl">
                                {site.brandInitials}
                            </span>
                            <button
                                type="button"
                                onClick={() => setMobileOpen(false)}
                                aria-label="Close menu"
                                className="min-h-[40px] min-w-[40px] rounded-xl border border-white/10 bg-lightBlack text-grey hover:text-white flex items-center justify-center transition-colors"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <title>Close menu</title>
                                    <path
                                        d="M18 6L6 18M6 6L18 18"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>

                        <nav className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4">
                            <ul className="flex flex-col gap-1.5">
                                {renderNavItems(true)}
                            </ul>
                        </nav>

                        <div className="shrink-0 px-5 py-4 border-t border-white/10 text-sm text-grey bg-[#111111]">
                            <p className="font-semibold text-white">
                                {site.name}
                            </p>
                            <p className="text-xs text-darkGrey mt-0.5">
                                {site.role} • {site.location.locality}
                            </p>
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
};
export default Header;
