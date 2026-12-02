import { buildClearSessionCookie } from 'components/utils/adminAuth';

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res
            .status(405)
            .json({ success: false, message: 'Method not allowed' });
    }

    res.setHeader('Set-Cookie', buildClearSessionCookie());
    return res.status(200).json({ success: true });
}
