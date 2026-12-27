const asyncHandler = require('./asyncHandler.js')
const ApiResponse = require('../utils/ApiResponse.js') 

const {
    registerUser,
    loginUser,
    getCurrentUser: getCurrentUserService,
    refreshAccessToken,
    logoutUser
} = require('../services/auth.service.js')

const register = asyncHandler(async(req,res)=>{
    const user = await registerUser(req.validateData.body)
    res.status(201).json(
        new ApiResponse(
            201,
            "User register successfully",
            user
        )
    )
})
const login = asyncHandler(async(req,res)=>{
    const result = await loginUser(req.validateData.body);
    res.status(200).json((
        new ApiResponse(
            200,
            "Login successfully",
            result
        )
    ))
})
const getCurrentUser = asyncHandler(async (req, res) => {
    const user = await getCurrentUserService(req.user.id);
    res.status(200).json(
        new ApiResponse(
            200,
            "Current user fetched successfully",
            user
        )
    );
});

const refreshToken = asyncHandler(async (req, res) => {
    const result = await refreshAccessToken(req.validateData.body.refreshToken);
    res.status(200).json(
        new ApiResponse(
            200,
            "Access token refreshed successfully",
            result
        )
    );
});

const logout = asyncHandler(async (req, res) => {
    const result = await logoutUser();
    res.status(200).json(
        new ApiResponse(
            200,
            result.message,
            null
        )
    );
});

module.exports = { register, login, getCurrentUser, refreshToken, logout };