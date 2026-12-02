import crypto from 'crypto';

const COOKIE_NAME = 'ms_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

const getAdminCredentials = () => ({
    username: process.env.ADMIN_USERNAME || 'molu',
    password: process.env.ADMIN_PASSWORD || 'Molu@2201',
});

const getSessionSecret = () => {
    if (process.env.ADMIN_SESSION_SECRET) {
        return process.env.ADMIN_SESSION_SECRET;
    }
    const { username, password } = getAdminCredentials();
    return crypto
        .createHash('sha256')
        .update(`portfolio-admin:${username}:${password}`)
        .digest('hex');
};

const safeEqual = (a, b) => {
    const bufA = Buffer.from(String(a));
    const bufB = Buffer.from(String(b));
    if (bufA.length !== bufB.length) {
        return false;
    }
    return crypto.timingSafeEqual(bufA, bufB);
};

export const verifyCredentials = (username, password) => {
    const expected = getAdminCredentials();
    return (
        safeEqual(username ?? '', expected.username) &&
        safeEqual(password ?? '', expected.password)
    );
};

const signPayload = (payloadB64) =>
    crypto
        .createHmac('sha256', getSessionSecret())
        .update(payloadB64)
        .digest('base64url');

export const createSessionToken = (username) => {
    const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
    const payload = Buffer.from(JSON.stringify({ username, exp })).toString(
        'base64url',
    );
    const sig = signPayload(payload);
    return `${payload}.${sig}`;
};

export const verifySessionToken = (token) => {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;

    const [payloadB64, sig] = parts;
    const expectedSig = signPayload(payloadB64);
    if (!safeEqual(sig, expectedSig)) return null;

    try {
        const parsed = JSON.parse(
            Buffer.from(payloadB64, 'base64url').toString('utf-8'),
        );
        if (!parsed?.username || !parsed?.exp) return null;
        if (Math.floor(Date.now() / 1000) > parsed.exp) return null;
        return parsed;
    } catch {
        return null;
    }
};

export const parseCookies = (cookieHeader = '') => {
    const cookies = {};
    cookieHeader.split(';').forEach((part) => {
        const idx = part.indexOf('=');
        if (idx === -1) return;
        const key = part.slice(0, idx).trim();
        const val = part.slice(idx + 1).trim();
        if (key) cookies[key] = decodeURIComponent(val);
    });
    return cookies;
};

export const getAdminSessionFromReq = (req) => {
    const cookies = parseCookies(req?.headers?.cookie || '');
    return verifySessionToken(cookies[COOKIE_NAME]);
};

export const buildSessionCookie = (token) => {
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
};

export const buildClearSessionCookie = () => {
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
};
