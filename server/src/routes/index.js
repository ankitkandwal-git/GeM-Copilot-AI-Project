const express = require('express')
const router = express.Router()
const authRoutes = require('./auth.routes.js')
const healthRoutes = require('./health.routes')
const tenderRoutes = require('./tender.routes.js')
const vendorRoutes = require('./vendor.routes.js')
const bidRoutes = require('./bid.routes.js')

router.use('/health',healthRoutes)
router.use('/auth',authRoutes)
router.use('/tenders',tenderRoutes)
router.use('/vendors',vendorRoutes)
router.use('/bids',bidRoutes)
module.exports = router