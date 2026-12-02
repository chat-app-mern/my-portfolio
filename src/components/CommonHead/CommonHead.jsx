import Head from 'next/head';
import { useRouter } from 'next/router';
import { useSiteData } from 'components/context/SiteDataContext';

const CommonHead = ({ metaData, pageType, noIndex = false }) => {
    const siteData = useSiteData();
    const { site, links, projects, pages, seo } = siteData;
    const BASE_URL = site.baseUrl.replace(/\/+$/, '');

    const title = metaData?.title ?? '';
    const description = metaData?.description ?? '';
    const keywords = metaData?.keywords ?? '';

    const ogTitle = metaData?.og?.title ?? title;
    const ogDescription = metaData?.og?.description ?? description;
    const ogImageRaw = metaData?.og?.image ?? site.heroImage;
    const ogImageAlt =
        metaData?.og?.imageAlt ?? `${site.name} — ${site.role}`;

    const router = useRouter();
    const rawPath = router?.asPath?.split('?')[0]?.split('#')[0] ?? '/';
    const normalizedPath =
        rawPath === '/' ? '/' : `${rawPath.replace(/\/+$/, '')}/`;
    const canonicalUrl = `${BASE_URL}${normalizedPath}`;

    const absoluteOgImage = ogImageRaw.startsWith('http')
        ? ogImageRaw
        : `${BASE_URL}${ogImageRaw}`;

    const isContactPage = pageType === 'ContactPage';
    const isHomePage = !noIndex && (!pageType || pageType === 'WebSite');

    const robotsContent = noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    const websiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: site.siteName,
        url: `${BASE_URL}/`,
        inLanguage: 'en',
        publisher: { '@id': `${BASE_URL}/#person` },
    };

    const webPageSchema = {
        '@context': 'https://schema.org',
        '@type': isContactPage ? 'ContactPage' : 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: isContactPage ? pages.contact.schema.name : title,
        description: isContactPage
            ? pages.contact.schema.description
            : description,
        inLanguage: 'en',
        isPartOf: { '@id': `${BASE_URL}/#website` },
        primaryImageOfPage: {
            '@type': 'ImageObject',
            url: absoluteOgImage,
        },
        ...(isContactPage
            ? { mainEntity: { '@id': `${BASE_URL}/#person` } }
            : {}),
    };

    const breadcrumbItems = [
        {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BASE_URL}/`,
        },
        ...(isContactPage
            ? [
                  {
                      '@type': 'ListItem',
                      position: 2,
                      name: pages.contact.title || 'Contact Me',
                      item: `${BASE_URL}/contact-me/`,
                  },
              ]
            : []),
    ];

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
    };

    const personSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${BASE_URL}/#profile`,
        url: `${BASE_URL}/`,
        mainEntity: {
            '@type': 'Person',
            '@id': `${BASE_URL}/#person`,
            name: site.name,
            jobTitle: site.role,
            description: seo.personDescription,
            url: `${BASE_URL}/`,
            email: `mailto:${site.email}`,
            image: `${BASE_URL}${site.heroImage}`,
            worksFor: {
                '@type': 'Organization',
                name: seo.worksFor.name,
                url: seo.worksFor.url,
            },
            hasOccupation: {
                '@type': 'Occupation',
                name: site.role,
                occupationLocation: {
                    '@type': 'City',
                    name: site.location.locality,
                },
                skills: seo.knowsAbout.join(', '),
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
            ...(Array.isArray(seo.awards) && seo.awards.length > 0
                ? { award: seo.awards }
                : {}),
            knowsAbout: seo.knowsAbout,
            sameAs: [
                links.linkedin,
                links.instagram,
                links.credly,
                links.github,
            ].filter(Boolean),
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

    return (
        <Head>
            <title>{title}</title>

            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="author" content={site.name} />
            <meta name="publisher" content={site.name} />
            <meta name="robots" content={robotsContent} />
            <meta name="theme-color" content="#121212" />
            <meta name="format-detection" content="telephone=no" />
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

            {/* Canonical & Hreflang */}
            {!noIndex && <link rel="canonical" href={canonicalUrl} />}
            {!noIndex && (
                <link rel="alternate" hrefLang="en" href={canonicalUrl} />
            )}
            {!noIndex && (
                <link
                    rel="alternate"
                    hrefLang="x-default"
                    href={canonicalUrl}
                />
            )}

            {/* Open Graph */}
            <meta property="og:locale" content="en_IN" />
            <meta property="og:title" content={ogTitle} />
            <meta property="og:description" content={ogDescription} />
            <meta property="og:image" content={absoluteOgImage} />
            <meta property="og:image:alt" content={ogImageAlt} />
            <meta property="og:image:width" content="1254" />
            <meta property="og:image:height" content="1254" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:site_name" content={site.siteName} />

            {/* Twitter / X Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={ogTitle} />
            <meta name="twitter:description" content={ogDescription} />
            <meta name="twitter:image" content={absoluteOgImage} />
            <meta name="twitter:image:alt" content={ogImageAlt} />

            {/* WebSite & WebPage & Breadcrumb schemas — indexable pages */}
            {!noIndex && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(websiteSchema),
                    }}
                />
            )}
            {!noIndex && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(webPageSchema),
                    }}
                />
            )}
            {!noIndex && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(breadcrumbSchema),
                    }}
                />
            )}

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
        </Head>
    );
};

export default CommonHead;
