import Image from 'next/image';
import Link from 'next/link';
import siteData from 'components/data/siteData.json';
import useExperience from 'components/utils/useExperience';

const BannerSection = () => {
    const experience = useExperience();
    const { banner, socialLinks } = siteData;

    return (
        <section className="section-padding-bottom" id="banner">
            <div className="container">
                <div className="flex flex-wrap -mx-4 items-center gap-7 lg:gap-0">
                    <div className="w-full lg:w-6/12 px-4">
                        <div className="pt-10 lg:py-14">
                            <p className="text-grey text-center md:text-left text-xl md:text-2xl font-semibold pb-2.5">
                                {banner.greeting}
                            </p>
                            <h1 className="py-6">
                                <span className="text-lightGrey text-center md:text-left text-2xl md:text-3xl font-bold block">
                                    {banner.name}
                                </span>
                                <span className="text-primary font-black text-center md:text-left text-4xl md:text-5xl uppercase block">
                                    {banner.role}
                                </span>
                            </h1>
                            <div>
                                <div className="flex flex-wrap justify-center md:justify-start gap-5">
                                    {socialLinks.map((social) => (
                                        <Link
                                            key={social.key}
                                            href={social.href}
                                            aria-label={social.label}
                                            target={
                                                social.external
                                                    ? '_blank'
                                                    : undefined
                                            }
                                            className="h-12 w-12 border border-grey hover:border-primary transition-all ease-in-out duration-300 rounded-full inline-flex items-center justify-center p-2 cursor-pointer"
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
                                <div className="text-center md:text-left py-6 md:py-10">
                                    <Link
                                        href={banner.ctaHref}
                                        className="btn outline"
                                    >
                                        {banner.ctaText}
                                    </Link>
                                </div>
                                <div className="block md:inline-block">
                                    <div className="bg-lightBlack p-6 rounded-lg w-full">
                                        <div className="pb-3 text-2xl text-primary font-extrabold">
                                            {experience}
                                        </div>
                                        <div className="text-xl font-bold text-grey">
                                            {banner.experienceLabel}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full lg:w-6/12 px-4">
                        <div className="lg:py-5">
                            <div className="aspect-square w-full max-w-[480px] mx-auto relative overflow-hidden rounded-2xl">
                                <Image
                                    src={banner.image}
                                    alt={banner.imageAlt}
                                    className="object-contain object-center"
                                    sizes="(max-width: 1024px) 100vw, 480px"
                                    fill
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BannerSection;
