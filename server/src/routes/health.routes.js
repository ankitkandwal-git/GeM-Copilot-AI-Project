const express = require("express");
const router = express.Router();
const { healthCheck } = require("../controllers/health.controller.js");

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Check server health
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: Server is running successfully.
 */
router.get("/", healthCheck);

module.exports = router;
