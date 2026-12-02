import {
    buildSessionCookie,
    createSessionToken,
    verifyCredentials,
} from 'components/utils/adminAuth';

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res
            .status(405)
            .json({ success: false, message: 'Method not allowed' });
    }

    const { username, password } = req.body || {};

    if (!verifyCredentials(username, password)) {
        return res.status(401).json({
            success: false,
            message: 'Invalid username or password.',
        });
    }

    const token = createSessionToken(username);
    res.setHeader('Set-Cookie', buildSessionCookie(token));

    return res.status(200).json({
        success: true,
        user: { username },
    });
}
