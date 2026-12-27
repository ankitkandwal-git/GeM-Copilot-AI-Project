const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware.js");
const authorizeRoles = require("../middleware/authorizeRoles.js");
const validate = require("../middleware/validate.middleware.js");
const {
  createNotificationSchema,
  notificationIdSchema,
} = require("../validators/notification.validator.js");
const {
  createNotification,
  getUserNotifications,
  getNotificationById,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} = require("../controllers/notification.controller.js");

/**
 * @swagger
 * /notifications:
 *   post:
 *     summary: Create a notification or broadcast announcement (Admin only)
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, message, type]
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 1
 *               title:
 *                 type: string
 *                 example: System Maintenance
 *               message:
 *                 type: string
 *                 example: Scheduled maintenance tonight at 11 PM IST.
 *               type:
 *                 type: string
 *                 example: SYSTEM_ANNOUNCEMENT
 *               channel:
 *                 type: string
 *                 enum: [IN_APP, EMAIL, BOTH]
 *                 example: IN_APP
 *     responses:
 *       201:
 *         description: Notification created successfully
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
  authorizeRoles("Admin"),
  validate(createNotificationSchema),
  createNotification
);

/**
 * @swagger
 * /notifications:
 *   get:
 *     summary: Get current user's notifications
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Notifications fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/", authMiddleware, getUserNotifications);

/**
 * @swagger
 * /notifications/read-all:
 *   patch:
 *     summary: Mark all of the current user's notifications as read
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All notifications marked as read
 *       401:
 *         description: Unauthorized
 */
router.patch("/read-all", authMiddleware, markAllAsRead);

/**
 * @swagger
 * /notifications/{id}:
 *   get:
 *     summary: Get a single notification by ID
 *     tags: [Notifications]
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
 *         description: Notification fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Notification not found
 */
router.get(
  "/:id",
  authMiddleware,
  validate(notificationIdSchema),
  getNotificationById
);

/**
 * @swagger
 * /notifications/{id}/read:
 *   patch:
 *     summary: Mark a notification as read
 *     tags: [Notifications]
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
 *         description: Notification marked as read
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Notification not found
 */
router.patch(
  "/:id/read",
  authMiddleware,
  validate(notificationIdSchema),
  markAsRead
);

/**
 * @swagger
 * /notifications/{id}:
 *   delete:
 *     summary: Soft-delete a notification
 *     tags: [Notifications]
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
 *         description: Notification deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Notification not found
 */
router.delete(
  "/:id",
  authMiddleware,
  validate(notificationIdSchema),
  deleteNotification
);

module.exports = router;
