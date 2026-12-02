module.exports = {
    siteUrl: 'https://portfolio-maurya-soni.vercel.app',
    generateRobotsTxt: false,
    sitemapSize: 5000,
    exclude: ['/admin', '/thank-you', '/404', '/500'],
    trailingSlash: true,
    transform: async (config, path) => {
        const pageDates = {
            '/': '2026-12-02',
            '/contact-me': '2026-12-02',
        };
        const isHome = path === '/';
        return {
            loc: path,
            changefreq: isHome ? 'weekly' : 'monthly',
            priority: isHome ? 1.0 : 0.8,
            lastmod: pageDates[path] ?? new Date().toISOString().split('T')[0],
        };
    },
};
