import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import CommonHead from 'components/components/CommonHead/CommonHead';
import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import ContactForm from 'components/components/ContactForm/ContactForm';
import ReCaptchaProviderWrapper from 'components/wrappers/RecaptchaWrapper/RecaptchaWrapper';
import siteDataFallback from 'components/data/siteData.json';
import { useSiteData } from 'components/context/SiteDataContext';

const ContactMePage = () => {
    const siteData = useSiteData() || siteDataFallback;
    const { site, socialLinks } = siteData;
    const { contact } = siteData.pages;
    const [copied, setCopied] = useState(false);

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
        <>
            <CommonHead metaData={contact.meta} pageType="ContactPage" />
            <ReCaptchaProviderWrapper>
                <div className="bg-grid-pattern relative">
                    <div className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
                    <CommonSectionWrapper
                        eyebrow={contact.eyebrow}
                        title={contact.title}
                        description={contact.description}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            {/* Left Info Hub */}
                            <div className="lg:col-span-5 space-y-5">
                                <div className="surface-card p-6 space-y-4">
                                    <p className="text-xs font-bold uppercase tracking-widest text-primary">
                                        Direct Contact
                                    </p>

                                    <div className="p-4 rounded-xl bg-black/50 border border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <p className="text-xs text-darkGrey font-semibold">
                                                Email
                                            </p>
                                            <a
                                                href={`mailto:${site.email}`}
                                                className="text-sm sm:text-base font-bold text-white hover:text-primary transition-colors break-all"
                                            >
                                                {site.email}
                                            </a>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleCopyEmail}
                                            className="px-3 py-1.5 rounded-lg bg-lightBlack border border-white/15 hover:border-primary text-xs font-bold text-lightGrey hover:text-white transition-colors cursor-pointer"
                                        >
                                            {copied ? 'Copied!' : 'Copy'}
                                        </button>
                                    </div>

                                    <div className="p-4 rounded-xl bg-black/50 border border-white/[0.06]">
                                        <p className="text-xs text-darkGrey font-semibold">
                                            Location
                                        </p>
                                        <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                                            {site.location.locality}, India
                                        </p>
                                    </div>

                                    <div className="pt-2">
                                        <p className="text-xs text-darkGrey font-semibold pb-3">
                                            Connect Online
                                        </p>
                                        <div className="flex flex-wrap gap-3">
                                            {socialLinks.map((social) => (
                                                <Link
                                                    key={social.key}
                                                    href={social.href}
                                                    target={
                                                        social.external
                                                            ? '_blank'
                                                            : undefined
                                                    }
                                                    aria-label={social.label}
                                                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/60 border border-white/15 hover:border-primary text-xs font-bold text-lightGrey hover:text-white transition-all"
                                                >
                                                    <Image
                                                        height={16}
                                                        width={16}
                                                        src={social.icon}
                                                        alt={social.label}
                                                        className="w-4 h-4 object-contain"
                                                    />
                                                    <span>
                                                        {social.shortLabel}
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="surface-card p-6">
                                    <p className="text-xs font-bold uppercase tracking-widest text-primary pb-3">
                                        How I Can Help
                                    </p>
                                    <ul className="space-y-3">
                                        {contact.capabilities.map((cap) => (
                                            <li
                                                key={cap}
                                                className="flex items-start gap-2.5 text-sm sm:text-base text-lightGrey"
                                            >
                                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                                <span>{cap}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Right Interactive Form */}
                            <div className="lg:col-span-7">
                                <ContactForm />
                            </div>
                        </div>
                    </CommonSectionWrapper>
                </div>
            </ReCaptchaProviderWrapper>
        </>
    );
};
export default ContactMePage;

export async function getStaticProps() {
    const { readSiteDataFromDisk } = await import(
        'components/utils/siteDataServer'
    );
    return {
        props: {
            siteData: readSiteDataFromDisk(),
        },
        revalidate: 3600,
    };
}
