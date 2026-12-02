import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSiteData } from 'components/context/SiteDataContext';

const Footer = () => {
    const siteData = useSiteData();
    const router = useRouter();
    const [copied, setCopied] = useState(false);
    const { site, navigation, socialLinks } = siteData;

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
    };

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
            toast.success('Email copied to clipboard');
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error('Unable to copy email');
        }
    };

    return (
        <footer className="bg-lightBlack/80 border-t border-white/[0.08] py-12">
            <div className="container">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-8 border-b border-white/[0.08]">
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-3 group"
                        >
                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 text-primary font-black text-xl group-hover:bg-primary group-hover:text-white transition-all">
                                {site.brandInitials}
                            </span>
                            <span className="text-white font-bold text-2xl">
                                {site.name}
                            </span>
                        </Link>
                        <p className="text-grey text-sm sm:text-base mt-3 max-w-md">
                            {site.tagline}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="px-4 py-2.5 rounded-xl border border-white/15 bg-black/60 hover:border-primary text-sm font-semibold text-lightGrey hover:text-white transition-all cursor-pointer"
                        >
                            {copied ? 'Copied Email!' : site.email}
                        </button>
                        <div className="flex flex-wrap gap-3">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.key}
                                    href={social.href}
                                    className="h-11 w-11 border border-white/15 bg-black/50 hover:border-primary hover:-translate-y-0.5 transition-all ease-in-out duration-300 rounded-xl inline-flex items-center justify-center p-2.5 cursor-pointer"
                                    target={
                                        social.external ? '_blank' : undefined
                                    }
                                    aria-label={social.label}
                                    title={social.shortLabel}
                                >
                                    <Image
                                        height={18}
                                        width={18}
                                        src={social.icon}
                                        alt={social.label}
                                        className="w-full h-full object-contain"
                                    />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <nav aria-label="Footer navigation">
                        <ul className="flex gap-5 sm:gap-8 flex-wrap items-center">
                            {navigation.map((item) => (
                                <li key={item.sectionId}>
                                    {item.isPage ? (
                                        <Link
                                            className="text-base font-medium text-grey transition-colors hover:text-primary"
                                            href={item.href}
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <a
                                            href={item.href}
                                            onClick={(e) =>
                                                scrollToSection(
                                                    e,
                                                    item.sectionId,
                                                )
                                            }
                                            className="text-base font-medium text-grey transition-colors hover:text-primary cursor-pointer"
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <p className="text-sm text-darkGrey">
                        © {new Date().getFullYear()} {site.name}. All rights
                        reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
