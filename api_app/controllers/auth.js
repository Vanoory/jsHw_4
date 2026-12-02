const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const keys = require('../config/keys');

module.exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                error: { message: 'This email already exists' }
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({ email, passwordHash });

        res.status(201).json({
            success: true,
            data: { id: user._id, email: user.email }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: { message: error.message }
        });
    }
};

module.exports.login = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.body.email });

        if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
            return res.status(401).json({
                success: false,
                error: { message: 'Authorization error' }
            });
        }

        const accessToken = jwt.sign(
            { email: user.email, userId: user._id },
            keys.jwt,
            { expiresIn: '1h' }
        );

        res.status(200).json({
            success: true,
            data: { accessToken }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: { message: error.message }
        });
    }
};
