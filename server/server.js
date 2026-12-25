require("dotenv").config()

const app = require('./src/app.js')
const pool = require('./src/config/db.js')

const PORT = process.env.PORT || 5000;

const startServer = async() =>{
    try{
        await pool.query("SELECT NOW()")
        app.listen(PORT,()=>{
            console.log(`Server running  at ${PORT}`)
        })
    }catch(err){
        console.log(`Failed to start server`,err.message)
        process.exit(1)
    }
}

startServer()