import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSiteData } from 'components/context/SiteDataContext';
import useExperience from 'components/utils/useExperience';

const BannerSection = () => {
    const siteData = useSiteData();
    const experience = useExperience();
    const [copied, setCopied] = useState(false);
    const { site, banner, socialLinks } = siteData;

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
        <section
            className="relative section-padding-bottom pt-8 lg:pt-12 bg-grid-pattern"
            id="banner"
        >
            <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-[120px]" />
            <div className="container relative">
                <div className="flex flex-wrap -mx-4 items-center gap-y-10">
                    <div className="w-full lg:w-7/12 px-4">
                        <div className="text-center md:text-left">
                            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-lightBlack border border-white/10 text-xs sm:text-sm font-semibold text-lightGrey mb-6">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                <span>{site.availability}</span>
                            </div>

                            <p className="text-grey text-lg sm:text-xl font-semibold">
                                {banner.greeting}
                            </p>

                            <h1 className="pt-2 pb-4">
                                <span className="text-white text-2xl min-[440px]:text-3xl md:text-4xl lg:text-5xl font-black block tracking-tight">
                                    {banner.name}
                                </span>
                                <span className="text-primary font-black text-3xl min-[440px]:text-4xl md:text-5xl lg:text-[54px] uppercase block tracking-tight mt-1 leading-tight">
                                    {banner.role}
                                </span>
                            </h1>

                            <p className="text-grey text-base sm:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed pb-6">
                                {banner.summary}
                            </p>

                            {/* Social & Quick Copy Row */}
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pb-7">
                                {socialLinks.map((social) => (
                                    <Link
                                        key={social.key}
                                        href={social.href}
                                        aria-label={social.label}
                                        title={social.shortLabel}
                                        target={
                                            social.external
                                                ? '_blank'
                                                : undefined
                                        }
                                        className="h-11 w-11 border border-white/15 bg-lightBlack/80 hover:border-primary hover:-translate-y-0.5 transition-all duration-300 rounded-xl inline-flex items-center justify-center p-2.5 cursor-pointer"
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
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className="h-11 px-4 rounded-xl border border-white/15 bg-lightBlack/80 hover:border-primary text-sm font-semibold text-lightGrey hover:text-white inline-flex items-center gap-2 transition-all duration-300 cursor-pointer"
                                >
                                    <span>
                                        {copied ? 'Email Copied!' : 'Copy Email'}
                                    </span>
                                </button>
                            </div>

                            {/* Primary & Secondary CTAs */}
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pb-8">
                                <Link
                                    href={banner.ctaHref}
                                    className="btn primary w-full sm:w-auto"
                                >
                                    <span>{banner.ctaText}</span>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <title>Arrow right</title>
                                        <path
                                            d="M5 12H19M13 6L19 12L13 18"
                                            stroke="currentColor"
                                            strokeWidth="2.2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </Link>
                                <a
                                    href={banner.secondaryCtaHref}
                                    className="btn outline w-full sm:w-auto"
                                >
                                    {banner.secondaryCtaText}
                                </a>
                            </div>

                            {/* Interactive Highlight Stats */}
                            <div className="grid grid-cols-1 min-[540px]:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto md:mx-0">
                                {banner.highlights.map((item) => (
                                    <div
                                        key={item.id}
                                        className="surface-card-hover p-4 text-center md:text-left"
                                    >
                                        <div className="text-xl sm:text-2xl text-primary font-black">
                                            {item.value.replace(
                                                '{experience}',
                                                experience,
                                            )}
                                        </div>
                                        <div className="text-xs sm:text-sm font-semibold text-grey mt-1">
                                            {item.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-5/12 px-4">
                        <div className="relative max-w-[440px] mx-auto">
                            <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-primary/25 via-transparent to-primary/15 blur-xl" />
                            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-white/15 bg-lightBlack shadow-2xl">
                                <Image
                                    src={banner.image}
                                    alt={banner.imageAlt}
                                    className="object-contain object-center"
                                    sizes="(max-width: 1024px) 100vw, 440px"
                                    fill
                                    priority
                                />
                            </div>
                            <div className="hidden sm:flex flex-wrap justify-center gap-2 mt-4">
                                {banner.floatingBadges.map((badge) => (
                                    <span
                                        key={badge}
                                        className="px-3.5 py-1.5 rounded-full bg-lightBlack/95 border border-white/15 text-xs font-bold text-lightGrey hover:border-primary hover:text-primary transition-colors"
                                    >
                                        {badge}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BannerSection;
