const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware.js");
const authorizeRoles = require("../middleware/authorizeRoles.js");
const validate = require("../middleware/validate.middleware.js");
const {
  createBidSchema,
  updateBidSchema,
  bidIdSchema,
} = require("../validators/bid.validator.js");
const {
  createBid,
  getAllBids,
  getBidById,
  updateBid,
  submitBid,
  withdrawBid,
  shortlistBid,
  rejectBid,
  awardBid,
  deleteBid,
} = require("../controllers/bid.controller.js");

/**
 * @swagger
 * /bids:
 *   post:
 *     summary: Create a new Draft bid (Vendor only)
 *     tags: [Bids]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tender_id
 *               - vendor_id
 *               - quoted_amount
 *               - delivery_days
 *               - technical_proposal
 *               - financial_proposal
 *             properties:
 *               tender_id:
 *                 type: integer
 *                 example: 1
 *               vendor_id:
 *                 type: integer
 *                 example: 1
 *               quoted_amount:
 *                 type: number
 *                 example: 6200000
 *               delivery_days:
 *                 type: integer
 *                 example: 30
 *               technical_proposal:
 *                 type: string
 *                 example: 100 enterprise laptops meeting all GeM specifications.
 *               financial_proposal:
 *                 type: string
 *                 example: Unit price 62000 INR including GST and 3-year warranty.
 *               remarks:
 *                 type: string
 *                 example: Ready for immediate dispatch.
 *     responses:
 *       201:
 *         description: Bid created successfully
 *       400:
 *         description: Validation failed or tender not published/expired
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden or vendor not approved/blocked
 *       404:
 *         description: Tender or vendor not found
 *       409:
 *         description: Duplicate bid for this tender and vendor
 */
router.post(
  "/",
  authMiddleware,
  authorizeRoles("Vendor"),
  validate(createBidSchema),
  createBid
);

/**
 * @swagger
 * /bids:
 *   get:
 *     summary: Get all bids (Vendor sees only own bids)
 *     tags: [Bids]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Bids fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get(
  "/",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer", "Vendor"),
  getAllBids
);

/**
 * @swagger
 * /bids/{id}:
 *   get:
 *     summary: Get bid by ID (Vendor can only view own bid)
 *     tags: [Bids]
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
 *         description: Bid fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer", "Vendor"),
  validate(bidIdSchema),
  getBidById
);

/**
 * @swagger
 * /bids/{id}:
 *   put:
 *     summary: Update own Draft bid (Vendor only)
 *     tags: [Bids]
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
 *         description: Bid updated successfully
 *       400:
 *         description: Validation failed or bid not in Draft status
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("Vendor"),
  validate(updateBidSchema),
  updateBid
);

/**
 * @swagger
 * /bids/{id}/submit:
 *   patch:
 *     summary: Submit own Draft bid (Vendor only)
 *     tags: [Bids]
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
 *         description: Bid submitted successfully
 *       400:
 *         description: Invalid transition or tender expired
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.patch(
  "/:id/submit",
  authMiddleware,
  authorizeRoles("Vendor"),
  validate(bidIdSchema),
  submitBid
);

/**
 * @swagger
 * /bids/{id}/withdraw:
 *   patch:
 *     summary: Withdraw own Submitted bid (Vendor only)
 *     tags: [Bids]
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
 *         description: Bid withdrawn successfully
 *       400:
 *         description: Invalid transition
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.patch(
  "/:id/withdraw",
  authMiddleware,
  authorizeRoles("Vendor"),
  validate(bidIdSchema),
  withdrawBid
);

/**
 * @swagger
 * /bids/{id}/shortlist:
 *   patch:
 *     summary: Shortlist a Submitted bid (Procurement Officer only)
 *     tags: [Bids]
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
 *         description: Bid shortlisted successfully
 *       400:
 *         description: Invalid transition
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.patch(
  "/:id/shortlist",
  authMiddleware,
  authorizeRoles("Procurement Officer"),
  validate(bidIdSchema),
  shortlistBid
);

/**
 * @swagger
 * /bids/{id}/reject:
 *   patch:
 *     summary: Reject a Submitted or Shortlisted bid (Procurement Officer only)
 *     tags: [Bids]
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
 *         description: Bid rejected successfully
 *       400:
 *         description: Invalid transition
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.patch(
  "/:id/reject",
  authMiddleware,
  authorizeRoles("Procurement Officer"),
  validate(bidIdSchema),
  rejectBid
);

/**
 * @swagger
 * /bids/{id}/award:
 *   patch:
 *     summary: Award a Shortlisted bid (Procurement Officer only)
 *     tags: [Bids]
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
 *         description: Bid awarded successfully
 *       400:
 *         description: Invalid transition
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.patch(
  "/:id/award",
  authMiddleware,
  authorizeRoles("Procurement Officer"),
  validate(bidIdSchema),
  awardBid
);

/**
 * @swagger
 * /bids/{id}:
 *   delete:
 *     summary: Soft-delete a bid (Admin only; Awarded bids cannot be deleted)
 *     tags: [Bids]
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
 *         description: Bid deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 *       409:
 *         description: Awarded bids cannot be deleted
 */
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("Admin"),
  validate(bidIdSchema),
  deleteBid
);

module.exports = router;
