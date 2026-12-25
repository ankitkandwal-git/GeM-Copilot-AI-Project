const express = require('express')

const router = express.Router()

const {healthCheck} = require('./src/controller/health.controller.js')

router.get('/',healthCheck)

module.exports = router