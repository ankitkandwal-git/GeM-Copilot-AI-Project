const asyncHandler = require('./asyncHandler.js')
const ApiResponse = require('../utils/ApiResponse.js') 

const {
    registerUser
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

module.exports = { register };