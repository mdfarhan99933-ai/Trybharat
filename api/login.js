export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, message: 'Method Not Allowed' });
    }

    const { username, password } = req.body || {};
    const ADMIN_USER = process.env.ADMIN_USERNAME;
    const ADMIN_PASS = process.env.ADMIN_PASSWORD;

    if (!ADMIN_USER || !ADMIN_PASS) {
        return res.status(500).json({ 
            success: false, 
            message: 'Vercel Environment Variables set nahi hain!' 
        });
    }

    if (username === ADMIN_USER && password === ADMIN_PASS) {
        return res.status(200).json({ success: true, message: 'Login successful!' });
    } else {
        return res.status(401).json({ success: false, message: 'Galat Username ya Password!' });
    }
}
