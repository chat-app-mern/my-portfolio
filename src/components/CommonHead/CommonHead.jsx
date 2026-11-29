import Head from 'next/head';
import { useRouter } from 'next/router';
import siteData from 'components/data/siteData.json';

const CommonHead = ({ metaData, pageType }) => {
    const { site, links, projects, pages, seo } = siteData;
    const BASE_URL = site.baseUrl;

    const title = metaData?.title ?? '';
    const description = metaData?.description ?? '';
    const keywords = metaData?.keywords ?? '';

    const ogTitle = metaData?.og?.title ?? '';
    const ogDescription = metaData?.og?.description ?? '';
    const ogImageRaw = metaData?.og?.image ?? '';

    const router = useRouter();
    const canonicalPath = router?.asPath?.split('?')[0] ?? '';
    const canonicalUrl = `${BASE_URL}${canonicalPath}`;
    const absoluteOgImage = ogImageRaw.startsWith('http')
        ? ogImageRaw
        : `${BASE_URL}${ogImageRaw}`;

    const isContactPage = pageType === 'ContactPage';
    const isHomePage = !pageType || pageType === 'WebSite';

    const websiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.siteName,
        url: `${BASE_URL}/`,
    };

    const personSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: `${BASE_URL}/`,
        mainEntity: {
            '@type': 'Person',
            '@id': `${BASE_URL}/#person`,
            name: site.name,
            jobTitle: site.role,
            description: seo.personDescription,
            email: `mailto:${site.email}`,
            image: `${BASE_URL}${site.heroImage}`,
            worksFor: {
                '@type': 'Organization',
                name: seo.worksFor.name,
                url: seo.worksFor.url,
            },
            alumniOf: seo.alumniOf.map((edu) => ({
                '@type': 'EducationalOrganization',
                name: edu.name,
                url: edu.url,
            })),
            address: {
                '@type': 'PostalAddress',
                addressLocality: site.location.locality,
                addressCountry: site.location.country,
            },
            hasCredential: seo.credentials.map((cred) => ({
                '@type': 'EducationalOccupationalCredential',
                name: cred.name,
                credentialCategory: 'certificate',
                recognizedBy: {
                    '@type': 'Organization',
                    name: cred.recognizedBy.name,
                    ...(cred.recognizedBy.url
                        ? { url: cred.recognizedBy.url }
                        : {}),
                },
                ...(cred.url ? { url: cred.url } : {}),
            })),
            knowsAbout: seo.knowsAbout,
            sameAs: [
                links.linkedin,
                links.instagram,
                links.credly,
                links.github,
            ],
        },
    };

    const projectsSchema = projects.items.map((project) => ({
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: project.schemaName || project.title,
        description: project.schemaDescription || project.description,
        programmingLanguage: project.programmingLanguage,
        codeRepository: project.link,
        author: { '@id': `${BASE_URL}/#person` },
    }));

    const contactPageSchema = {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        url: `${BASE_URL}/contact-me/`,
        name: pages.contact.schema.name,
        description: pages.contact.schema.description,
        mainEntity: {
            '@id': `${BASE_URL}/#person`,
        },
    };

    return (
        <Head>
            <title>{title}</title>

            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta
                name="google-site-verification"
                content={process.env.NEXT_GOOGLE_SITE_VERIFICATION ?? ''}
            />

            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
            <meta charSet="UTF-8" />

            <link rel="icon" type="image/x-icon" href="/favicon.ico" />
            <link
                rel="icon"
                type="image/png"
                sizes="32x32"
                href="/favicon.ico"
            />
            <link
                rel="icon"
                type="image/png"
                sizes="16x16"
                href="/favicon.ico"
            />
            <link rel="apple-touch-icon" href="/favicon.ico" />
            <link rel="shortcut icon" href="/favicon.ico" />

            {/* Open Graph */}
            <meta property="og:title" content={ogTitle} />
            <meta property="og:description" content={ogDescription} />
            <meta property="og:image" content={absoluteOgImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:site_name" content={site.siteName} />

            {/* Twitter / X Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={ogTitle} />
            <meta name="twitter:description" content={ogDescription} />
            <meta name="twitter:image" content={absoluteOgImage} />

            <link rel="canonical" href={canonicalUrl} />

            {/* WebSite schema — all pages */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(websiteSchema),
                }}
            />

            {/* Person + ProfilePage schema — homepage only */}
            {isHomePage && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(personSchema),
                    }}
                />
            )}

            {/* SoftwareSourceCode schema for each project — homepage only */}
            {isHomePage &&
                projectsSchema.map((schema) => (
                    <script
                        key={schema.codeRepository || schema.name}
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(schema),
                        }}
                    />
                ))}

            {/* ContactPage schema */}
            {isContactPage && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(contactPageSchema),
                    }}
                />
            )}
        </Head>
    );
};

export default CommonHead;
