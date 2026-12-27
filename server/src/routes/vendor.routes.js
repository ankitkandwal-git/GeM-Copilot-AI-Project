const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware.js");
const authorizeRoles = require("../middleware/authorizeRoles.js");
const validate = require("../middleware/validate.middleware.js");
const {
  createVendorSchema,
  updateVendorSchema,
  vendorIdSchema,
} = require("../validators/vendor.validator.js");
const {
  createVendor,
  getAllVendors,
  getVendorById,
  updateVendor,
  approveVendor,
  rejectVendor,
  blockVendor,
  deleteVendor,
} = require("../controllers/vendor.controller.js");

/**
 * @swagger
 * /vendors:
 *   post:
 *     summary: Register a new vendor (status starts as Pending)
 *     tags: [Vendors]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - company_name
 *               - gst_number
 *               - pan_number
 *               - email
 *               - phone
 *               - address
 *               - city
 *               - state
 *               - pincode
 *               - contact_person
 *             properties:
 *               company_name:
 *                 type: string
 *                 example: Acme Tech Pvt Ltd
 *               company_type:
 *                 type: string
 *                 example: Private Limited
 *               gst_number:
 *                 type: string
 *                 example: 27ABCDE1234F1Z5
 *               pan_number:
 *                 type: string
 *                 example: ABCDE1234F
 *               msme_number:
 *                 type: string
 *                 example: UDYAM-MH-01-0001234
 *               startup_india_number:
 *                 type: string
 *                 example: DIPP12345
 *               iso_certificate:
 *                 type: string
 *                 example: ISO 9001:2015
 *               email:
 *                 type: string
 *                 example: contact@acmetech.in
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               website:
 *                 type: string
 *                 example: https://acmetech.in
 *               address:
 *                 type: string
 *                 example: 42 MG Road, Tech Park
 *               city:
 *                 type: string
 *                 example: Pune
 *               state:
 *                 type: string
 *                 example: Maharashtra
 *               country:
 *                 type: string
 *                 example: India
 *               pincode:
 *                 type: string
 *                 example: "411001"
 *               contact_person:
 *                 type: string
 *                 example: Ankit Sharma
 *     responses:
 *       201:
 *         description: Vendor created successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       409:
 *         description: Duplicate GST, PAN, or Email
 */
router.post(
  "/",
  authMiddleware,
  authorizeRoles("Admin", "Vendor","Procurement Officer"),
  validate(createVendorSchema),
  createVendor
);

/**
 * @swagger
 * /vendors:
 *   get:
 *     summary: Get all vendors (Vendor role sees only own profile)
 *     tags: [Vendors]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Vendors fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get(
  "/",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer", "Vendor", "Auditor"),
  getAllVendors
);

/**
 * @swagger
 * /vendors/{id}:
 *   get:
 *     summary: Get vendor by ID (Vendor role can only view own profile)
 *     tags: [Vendors]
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
 *         description: Vendor fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Vendor not found
 */
router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer", "Vendor", "Auditor"),
  validate(vendorIdSchema),
  getVendorById
);

/**
 * @swagger
 * /vendors/{id}:
 *   put:
 *     summary: Update vendor (Admin or own Vendor profile)
 *     tags: [Vendors]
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
 *         description: Vendor updated successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Vendor not found
 *       409:
 *         description: Duplicate GST, PAN, or Email
 */
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("Admin", "Vendor"),
  validate(updateVendorSchema),
  updateVendor
);

/**
 * @swagger
 * /vendors/{id}/approve:
 *   patch:
 *     summary: Approve a vendor (Admin or Procurement Officer)
 *     tags: [Vendors]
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
 *         description: Vendor approved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Vendor not found
 *       409:
 *         description: Vendor already approved or blocked
 */
router.patch(
  "/:id/approve",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer"),
  validate(vendorIdSchema),
  approveVendor
);

/**
 * @swagger
 * /vendors/{id}/reject:
 *   patch:
 *     summary: Reject a vendor (Admin or Procurement Officer)
 *     tags: [Vendors]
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
 *         description: Vendor rejected successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Vendor not found
 *       409:
 *         description: Vendor already rejected
 */
router.patch(
  "/:id/reject",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer"),
  validate(vendorIdSchema),
  rejectVendor
);

/**
 * @swagger
 * /vendors/{id}/block:
 *   patch:
 *     summary: Block a vendor (Admin only)
 *     tags: [Vendors]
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
 *         description: Vendor blocked successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Vendor not found
 *       409:
 *         description: Vendor already blocked
 */
router.patch(
  "/:id/block",
  authMiddleware,
  authorizeRoles("Admin"),
  validate(vendorIdSchema),
  blockVendor
);

/**
 * @swagger
 * /vendors/{id}:
 *   delete:
 *     summary: Soft-delete a vendor (Admin only)
 *     tags: [Vendors]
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
 *         description: Vendor deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Vendor not found
 */
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("Admin"),
  validate(vendorIdSchema),
  deleteVendor
);

module.exports = router;
