import Link from 'next/link';

const StatusSection = ({
    badge,
    title,
    description,
    link = false,
    linkText = 'Go to Home Page',
    linkUrl = '/',
    secondaryLink = false,
    secondaryLinkText = 'Contact Me',
    secondaryLinkUrl = '/contact-me',
}) => {
    return (
        <section className="section-padding bg-grid-pattern relative">
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/15 rounded-full blur-[120px]" />
            <div className="container relative">
                <div className="max-w-2xl mx-auto surface-card p-6 sm:p-10 md:p-12 text-center">
                    {badge && (
                        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest mb-5">
                            {badge}
                        </span>
                    )}
                    <h1 className="text-4xl sm:text-6xl md:text-8xl text-white font-black tracking-tight">
                        {title}
                    </h1>
                    <p className="text-base sm:text-xl pt-5 text-grey font-medium leading-relaxed">
                        {description}
                    </p>
                    {(link || secondaryLink) && (
                        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-8">
                            {link && (
                                <Link
                                    className="btn primary w-full sm:w-auto"
                                    href={linkUrl}
                                >
                                    {linkText}
                                </Link>
                            )}
                            {secondaryLink && (
                                <Link
                                    className="btn outline w-full sm:w-auto"
                                    href={secondaryLinkUrl}
                                >
                                    {secondaryLinkText}
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
export default StatusSection;
