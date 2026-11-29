import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import siteData from 'components/data/siteData.json';

const Footer = () => {
    const router = useRouter();
    const { site, navigation, socialLinks } = siteData;

    const scrollToSection = (e, sectionId) => {
        if (router.pathname === '/') {
            e.preventDefault();
            const element = document.getElementById(sectionId);
            if (element) {
                const yOffset = -68;
                const y =
                    element.getBoundingClientRect().top +
                    window.pageYOffset +
                    yOffset;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="bg-lightBlack py-10">
            <footer>
                <div className="container">
                    <div className="flex justify-between md:items-center gap-8 md:gap-12 flex-col">
                        <div>
                            <Link
                                href={'/'}
                                className="text-primary font-bold text-3xl"
                            >
                                {site.brandInitials}
                            </Link>
                        </div>
                        <div>
                            <nav>
                                <ul className="flex gap-8 md:gap-14 flex-wrap md:items-center flex-col md:flex-row">
                                    {navigation.map((item) => (
                                        <li key={item.sectionId}>
                                            {item.isPage ? (
                                                <Link
                                                    className="text-xl font-medium text-grey transition-all duration-300 ease-in-out hover:text-primary"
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
                                                    className="text-xl font-medium text-grey transition-all duration-300 ease-in-out hover:text-primary cursor-pointer"
                                                >
                                                    {item.label}
                                                </a>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>
                        <div className="flex flex-wrap gap-5">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.key}
                                    href={social.href}
                                    className="h-12 w-12 border border-grey hover:border-primary transition-all ease-in-out duration-300 rounded-full inline-flex items-center justify-center p-2 cursor-pointer"
                                    target={
                                        social.external ? '_blank' : undefined
                                    }
                                    aria-label={social.label}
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
            </footer>
        </div>
    );
};

export default Footer;
