const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware.js");
const validate = require("../middleware/validate.middleware.js");
const {
  summarizeTenderSchema,
  explainClauseSchema,
  eligibilityCheckSchema,
  askSchema,
} = require("../validators/ai.validator.js");
const {
  summarizeTender,
  explainClause,
  checkEligibility,
  askCopilot,
} = require("../controllers/ai.controller.js");

/**
 * @swagger
 * /ai/summarize-tender:
 *   post:
 *     summary: Summarize a tender using Gemini AI
 *     tags: [AI Copilot]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [tenderId]
 *             properties:
 *               tenderId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Tender summarized successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Tender not found
 *       429:
 *         description: Gemini quota exceeded
 *       504:
 *         description: Gemini request timed out
 */
router.post(
  "/summarize-tender",
  authMiddleware,
  validate(summarizeTenderSchema),
  summarizeTender
);

/**
 * @swagger
 * /ai/explain-clause:
 *   post:
 *     summary: Explain a tender clause in simple business terms
 *     tags: [AI Copilot]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [clause]
 *             properties:
 *               clause:
 *                 type: string
 *                 example: The bidder shall possess valid ISO 27001 certification.
 *     responses:
 *       200:
 *         description: Clause explained successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       429:
 *         description: Gemini quota exceeded
 *       504:
 *         description: Gemini request timed out
 */
router.post(
  "/explain-clause",
  authMiddleware,
  validate(explainClauseSchema),
  explainClause
);

/**
 * @swagger
 * /ai/eligibility-check:
 *   post:
 *     summary: Evaluate vendor eligibility against a tender using Gemini AI
 *     tags: [AI Copilot]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [tenderId, vendorId]
 *             properties:
 *               tenderId:
 *                 type: integer
 *                 example: 1
 *               vendorId:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: Eligibility check completed
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Tender or vendor not found
 *       429:
 *         description: Gemini quota exceeded
 *       504:
 *         description: Gemini request timed out
 */
router.post(
  "/eligibility-check",
  authMiddleware,
  validate(eligibilityCheckSchema),
  checkEligibility
);

/**
 * @swagger
 * /ai/ask:
 *   post:
 *     summary: Ask GeM Guardian AI a procurement question
 *     tags: [AI Copilot]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [question]
 *             properties:
 *               question:
 *                 type: string
 *                 example: What documents are mandatory to bid on an IT GeM tender?
 *     responses:
 *       200:
 *         description: Response generated successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       429:
 *         description: Gemini quota exceeded
 *       504:
 *         description: Gemini request timed out
 */
router.post("/ask", authMiddleware, validate(askSchema), askCopilot);

module.exports = router;
