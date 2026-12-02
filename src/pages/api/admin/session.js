import { getAdminSessionFromReq } from 'components/utils/adminAuth';

export default function handler(req, res) {
    if (req.method !== 'GET') {
        return res
            .status(405)
            .json({ success: false, message: 'Method not allowed' });
    }

    const session = getAdminSessionFromReq(req);
    if (!session) {
        return res.status(401).json({ authenticated: false });
    }

    return res.status(200).json({
        authenticated: true,
        username: session.username,
    });
}
