const cors = require('cors')

const corsOption = {
    origin : process.env.CLIENT_URL,
    Credential:true
}

module.exports = cors(corsOption)