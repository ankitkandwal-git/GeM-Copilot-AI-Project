
const {z} = require('zod')

const registerSchema = z.object({
    body:z.object({
        name:z.string.min(3),
        email:z.email(),
        password:z.string().min(5)
    })
})

module.exports = registerSchema