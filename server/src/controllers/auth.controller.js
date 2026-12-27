const asyncHandler = require('./asyncHandler.js')
const ApiResponse = require('../utils/ApiResponse.js') 

const {
    registerUser
} = require('../services/auth.service.js')
const {loginUser} = require('../services/auth.service.js')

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
module.exports = { register,login };