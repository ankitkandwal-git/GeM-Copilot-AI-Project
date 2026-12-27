const express = require('express')
const router = express.Router()

const validate = require('../middleware/validate.middleware.js')
const {register, login} = require('../controllers/auth.controller.js')
const {loginSchema, registerSchema} = require('../validators/auth.validator.js')
/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               full_name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               phone:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum:
 *                   - Admin
 *                   - Procurement Officer
 *                   - Vendor
 *                   - Auditor
 *     responses:
 *       201:
 *         description: User registered successfully
 *       409:
 *         description: Email already exists
 */


router.post('/register', validate(registerSchema), register)
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User Login
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */


router.post('/login',validate(loginSchema),login)
module.exports = router