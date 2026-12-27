const express = require('express')
const router = express.Router()
const authRoutes = require('./auth.routes.js')
const healthRoutes = require('./health.routes')
const tenderRoutes = require('./tender.routes.js')

router.use('/health',healthRoutes)
router.use('/auth',authRoutes)
router.use('/tenders',tenderRoutes)
module.exports = router