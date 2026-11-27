module.exports = {
    siteUrl: 'https://portfolio-maurya-soni.vercel.app',
    generateRobotsTxt: false,
    sitemapSize: 5000,
    exclude: ['/thank-you', '/404', '/500'],
    trailingSlash: true,
    transform: async (config, path) => {
        const pageDates = {
            '/': '2026-11-27',
            '/contact-me': '2026-11-27',
        };
        return {
            loc: path,
            lastmod: pageDates[path] ?? new Date().toISOString().split('T')[0],
        };
    },
};
