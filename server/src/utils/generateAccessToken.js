const jwt = require('jsonwebtoken');

const generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role_name
        },
        process.env.JWT_ACCESS_TOKEN,
        {
            expiresIn: '15m'
        }
    );
};

module.exports = generateToken;