
const jwt = require('jsonwebtoken');

const generateRefreshToken = (user) => {
    return jwt.sign({
        id: user.id,
        role: user.role_name
    }, process.env.JWT_REFRESH_TOKEN);
};

module.exports = generateRefreshToken;