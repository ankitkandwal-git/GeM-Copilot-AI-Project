const { ZodError } = require("zod");

const errorHandler = (err,req,res,next) =>{
    if(err instanceof ZodError){
        return res.status(400).json({
            success:false,
            message: 'Validation failed',
            errors:err.errors.map((error) => ({
                field:error.path.join('.'),
                message:error.message
            }))
        })
    }
    res.status(err.statusCode||500).json({
        success:false,
        message:err.message || "Internal Server error"
    })
}

module.exports = errorHandler