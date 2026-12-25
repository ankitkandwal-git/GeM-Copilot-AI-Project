
const healthCheck = (req,res) =>{
    res.status(200).json({
        success:true,
        message: 'Server running successfully'
    })
}

module.exports = {
    healthCheck
}