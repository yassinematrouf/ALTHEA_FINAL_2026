function isAllowedOrigin(origin) {
    if (!origin) return true;

    const frontendUrl = (process.env.FRONTEND_URL || '').replace(/\/$/, '');
    if (frontendUrl && origin === frontendUrl) return true;
    if (origin === 'http://localhost:3000' || origin === 'http://127.0.0.1:3000') {
        return true;
    }
    return /^https:\/\/([a-z0-9-]+\.)*vercel\.app$/i.test(origin);
}

function createCorsOptions() {
    return {
        origin(origin, callback) {
            if (isAllowedOrigin(origin)) {
                callback(null, true);
            } else {
                callback(new Error(`CORS blocked for origin: ${origin}`));
            }
        },
        credentials: true,
    };
}

module.exports = { isAllowedOrigin, createCorsOptions };
