const rateLimit = require('express-rate-limit')

const limiter = rateLimit({
    windowMs: 15*60*1000,
    max:100000,
    standardHeaders: true,
    legacyHeaders:false,
    message:{
        success:false,
        message: "Too many request on server try again"
    }
})

module.exports = limiter