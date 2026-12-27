const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware.js");
const authorizeRoles = require("../middleware/authorizeRoles.js");
const validate = require("../middleware/validate.middleware.js");
const {
  createTenderSchema,
  updateTenderSchema,
  tenderIdSchema,
} = require("../validators/tender.validator.js");
const {
  createTender,
  getAllTenders,
  getTenderById,
  updateTender,
  publishTender,
  closeTender,
  deleteTender,
} = require("../controllers/tender.controller.js");

/**
 * @swagger
 * /tenders:
 *   post:
 *     summary: Create a new tender (Draft)
 *     tags: [Tenders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - department
 *               - estimated_value
 *               - bid_start_date
 *               - bid_end_date
 *             properties:
 *               title:
 *                 type: string
 *                 example: Supply of Office Laptops
 *               description:
 *                 type: string
 *                 example: Procurement of 100 business laptops with 3-year onsite warranty.
 *               department:
 *                 type: string
 *                 example: IT Department
 *               estimated_value:
 *                 type: number
 *                 example: 6500000
 *               bid_start_date:
 *                 type: string
 *                 format: date-time
 *                 example: 2027-01-10T09:00:00Z
 *               bid_end_date:
 *                 type: string
 *                 format: date-time
 *                 example: 2027-01-31T18:00:00Z
 *     responses:
 *       201:
 *         description: Tender created successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post(
  "/",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer"),
  validate(createTenderSchema),
  createTender
);

/**
 * @swagger
 * /tenders:
 *   get:
 *     summary: Get all active (non-deleted) tenders
 *     tags: [Tenders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Tenders fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/", authMiddleware, getAllTenders);

/**
 * @swagger
 * /tenders/{id}:
 *   get:
 *     summary: Get a tender by ID
 *     tags: [Tenders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tender fetched successfully
 *       400:
 *         description: Invalid ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Tender not found
 */
router.get("/:id", authMiddleware, validate(tenderIdSchema), getTenderById);

/**
 * @swagger
 * /tenders/{id}:
 *   put:
 *     summary: Update a Draft tender (Admin only)
 *     tags: [Tenders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               department:
 *                 type: string
 *               estimated_value:
 *                 type: number
 *               bid_start_date:
 *                 type: string
 *                 format: date-time
 *               bid_end_date:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Tender updated successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Tender not found
 *       409:
 *         description: Only Draft tenders can be updated
 */
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("Admin"),
  validate(updateTenderSchema),
  updateTender
);

/**
 * @swagger
 * /tenders/{id}/publish:
 *   patch:
 *     summary: Publish a Draft tender (Admin only)
 *     tags: [Tenders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tender published successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Tender not found
 *       409:
 *         description: Only Draft tenders can be published
 */
router.patch(
  "/:id/publish",
  authMiddleware,
  authorizeRoles("Admin"),
  validate(tenderIdSchema),
  publishTender
);

/**
 * @swagger
 * /tenders/{id}/close:
 *   patch:
 *     summary: Close a Published tender (Admin only)
 *     tags: [Tenders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tender closed successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Tender not found
 *       409:
 *         description: Only Published tenders can be closed
 */
router.patch(
  "/:id/close",
  authMiddleware,
  authorizeRoles("Admin"),
  validate(tenderIdSchema),
  closeTender
);

/**
 * @swagger
 * /tenders/{id}:
 *   delete:
 *     summary: Soft-delete a tender (Admin only)
 *     tags: [Tenders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tender deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Tender not found
 */
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("Admin"),
  validate(tenderIdSchema),
  deleteTender
);

module.exports = router;
