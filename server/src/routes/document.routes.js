const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware.js");
const authorizeRoles = require("../middleware/authorizeRoles.js");
const validate = require("../middleware/validate.middleware.js");
const uploadSingleDocument = require("../middleware/upload.middleware.js");
const {
  uploadDocumentSchema,
  documentIdSchema,
  tenderDocumentsSchema,
} = require("../validators/document.validator.js");
const {
  uploadDocument,
  getDocumentById,
  getDocumentText,
  getDocumentsByTenderId,
  deleteDocument,
} = require("../controllers/document.controller.js");

/**
 * @swagger
 * /documents/upload:
 *   post:
 *     summary: Upload a tender document (PDF, DOC, DOCX, max 20 MB)
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [file, tenderId]
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               tenderId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Document uploaded and text extracted successfully
 *       400:
 *         description: Missing/unsupported file, file too large, or validation failed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (Admin or Procurement Officer only)
 *       404:
 *         description: Tender not found
 */
router.post(
  "/upload",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer"),
  uploadSingleDocument,
  validate(uploadDocumentSchema),
  uploadDocument
);

/**
 * @swagger
 * /documents/tender/{tenderId}:
 *   get:
 *     summary: Get all uploaded documents for a tender
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: tenderId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tender documents fetched successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Tender not found
 */
router.get(
  "/tender/:tenderId",
  authMiddleware,
  validate(tenderDocumentsSchema),
  getDocumentsByTenderId
);

/**
 * @swagger
 * /documents/{id}:
 *   get:
 *     summary: Get document metadata by ID
 *     tags: [Documents]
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
 *         description: Document metadata fetched successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Document not found
 */
router.get(
  "/:id",
  authMiddleware,
  validate(documentIdSchema),
  getDocumentById
);

/**
 * @swagger
 * /documents/{id}/text:
 *   get:
 *     summary: Get extracted text for a document
 *     tags: [Documents]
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
 *         description: Extracted text fetched successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Document not found
 */
router.get(
  "/:id/text",
  authMiddleware,
  validate(documentIdSchema),
  getDocumentText
);

/**
 * @swagger
 * /documents/{id}:
 *   delete:
 *     summary: Soft-delete a document (Admin or Procurement Officer)
 *     tags: [Documents]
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
 *         description: Document deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Document not found
 */
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("Admin", "Procurement Officer"),
  validate(documentIdSchema),
  deleteDocument
);

module.exports = router;
