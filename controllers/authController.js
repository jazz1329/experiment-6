import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const login = (req, res) => {
    const { username, password } = req.body;

    // Dummy user verification (Replace with DB check, e.g., Redis or MongoDB)
    if (username === 'admin' && password === 'password') {
        // Create an access token
        const token = jwt.sign(
            { username: username, role: 'admin' },
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '1h' }
        );

        return res.json({
            message: 'Login successful',
            token
        });
    }

    return res.status(401).json({ message: 'Invalid credentials' });
};

export const getProfile = (req, res) => {
    // req.user is set by the authMiddleware
    res.json({
        message: 'Protected profile data',
        user: req.user
    });
};
