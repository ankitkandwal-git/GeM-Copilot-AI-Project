const bcrypt = require('bcrypt')

const ApiError = require('../utils/ApiError.js')
const generateAccessToken = require("../utils/generateAccessToken");
const generateRefreshToken = require("../utils/generateRefreshToken");
const {findUserByEmail,createUser,findRoleByName} = require('../repositories/user.repositories.js')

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



module.exports = { registerUser, loginUser };