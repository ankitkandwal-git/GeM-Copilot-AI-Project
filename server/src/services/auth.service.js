const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const ApiError = require('../utils/ApiError.js')
const generateAccessToken = require("../utils/generateAccessToken");
const generateRefreshToken = require("../utils/generateRefreshToken");
const {
    findUserByEmail,
    findUserById,
    createUser,
    findRoleByName
} = require('../repositories/user.repositories.js')

const registerUser = async(userData) =>{
    const {full_name,email,phone,role,password} = userData;

    const existedUser = await findUserByEmail(email)
    if (existedUser) throw new ApiError(409, "Already email is existed")
    const existRole = await findRoleByName(role)
    if (!existRole) throw new ApiError(404, "Role not found")

    const hashedPassword = await bcrypt.hash(password,10)
    const newUser = await createUser({
        full_name,
        email,
        password:hashedPassword,
        role_id:existRole.id,
        phone
    })
    return {
        ...newUser,role:existRole.name,
    }
}

const loginUser = async (userData) => {
    const { email, password } = userData;
    const existedUser = await findUserByEmail(email);
    if (!existedUser) {
        throw new ApiError(404, "Email not found");
    }
    const isPasswordMatch = await bcrypt.compare(
        password,
        existedUser.password
    );

    if (!isPasswordMatch) {
        throw new ApiError(401, "Invalid email or password");
    }
    const accessToken = generateAccessToken(existedUser);
    const refreshToken = generateRefreshToken(existedUser);
    delete existedUser.password;

    return {
        user: existedUser,
        accessToken,
        refreshToken,
    };
}



const getCurrentUser = async (userId) => {
    const user = await findUserById(userId);
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        role_name: user.role_name,
        is_active: user.is_active,
        created_at: user.created_at,
    };
};

const refreshAccessToken = async (token) => {
    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    } catch (err) {
        if (err.name === "TokenExpiredError") {
            throw new ApiError(401, "Refresh token has expired");
        }
        throw new ApiError(401, "Invalid refresh token");
    }

    const user = await findUserById(decoded.id);
    if (!user || user.is_active === false) {
        throw new ApiError(401, "Unauthorized: User not found or inactive");
    }

    const accessToken = generateAccessToken(user);
    return { accessToken };
};

const logoutUser = async () => {
    return {
        message: "Logged out successfully. Please remove both accessToken and refreshToken on the client.",
    };
};

module.exports = { registerUser, loginUser, getCurrentUser, refreshAccessToken, logoutUser };