import {
    buildSessionCookie,
    createSessionToken,
    verifyCredentials,
} from 'components/utils/adminAuth';
import { adminLoginSchema } from 'components/validations/adminLogin.validation';

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res
            .status(405)
            .json({ success: false, message: 'Method not allowed' });
    }

    const parsed = adminLoginSchema.safeParse(req.body || {});
    if (!parsed.success) {
        const errors = {};
        parsed.error.issues.forEach((issue) => {
            const field = issue.path[0];
            if (field && !errors[field]) {
                errors[field] = issue.message;
            }
        });
        return res.status(400).json({
            success: false,
            message: 'Please fix the errors below.',
            errors,
        });
    }

    const { username, password } = parsed.data;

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
