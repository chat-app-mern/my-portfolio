import { getAdminSessionFromReq } from 'components/utils/adminAuth';
import {
    readSiteDataFromDisk,
    writeSiteDataToDisk,
} from 'components/utils/siteDataServer';

const REQUIRED_SECTIONS = [
    'site',
    'links',
    'socialLinks',
    'navigation',
    'banner',
    'about',
    'skills',
    'timeline',
    'projects',
    'pages',
    'seo',
];

export default async function handler(req, res) {
    const session = getAdminSessionFromReq(req);
    if (!session) {
        return res
            .status(401)
            .json({ success: false, message: 'Unauthorized' });
    }

    if (req.method === 'GET') {
        try {
            const data = readSiteDataFromDisk();
            return res.status(200).json({ success: true, data });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message || 'Failed to read siteData.json',
            });
        }
    }

    if (req.method === 'PUT') {
        const nextData = req.body?.data;

        if (!nextData || typeof nextData !== 'object' || Array.isArray(nextData)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid site data payload.',
            });
        }

        const missing = REQUIRED_SECTIONS.filter((key) => !(key in nextData));
        if (missing.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Missing required top-level keys: ${missing.join(', ')}`,
            });
        }

        try {
            writeSiteDataToDisk(nextData);

            try {
                await res.revalidate('/');
                await res.revalidate('/contact-me');
            } catch {
                // Revalidation may be skipped in dev mode
            }

            return res.status(200).json({
                success: true,
                message: 'siteData.json updated successfully.',
                data: nextData,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message:
                    error.code === 'EROFS'
                        ? 'Filesystem is read-only in this deployed environment. Use Download JSON and commit the update.'
                        : error.message || 'Failed to write siteData.json',
            });
        }
    }

    return res
        .status(405)
        .json({ success: false, message: 'Method not allowed' });
}
