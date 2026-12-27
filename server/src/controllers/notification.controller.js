const asyncHandler = require("./asyncHandler.js");
const ApiResponse = require("../utils/ApiResponse.js");
const notificationService = require("../services/notification.service.js");

const createNotification = asyncHandler(async (req, res) => {
  const payload = {
    ...req.validateData.body,
    user_id: req.validateData.body.user_id || req.user.id,
  };
  const result = await notificationService.createNotification(payload);
  res
    .status(201)
    .json(new ApiResponse(201, "Notification created successfully", result));
});

const getUserNotifications = asyncHandler(async (req, res) => {
  const notifications = await notificationService.getUserNotifications(
    req.user.id
  );
  res
    .status(200)
    .json(
      new ApiResponse(200, "Notifications fetched successfully", notifications)
    );
});

const getNotificationById = asyncHandler(async (req, res) => {
  const notification = await notificationService.getNotificationById(
    req.validateData.params.id,
    req.user
  );
  res
    .status(200)
    .json(
      new ApiResponse(200, "Notification fetched successfully", notification)
    );
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await notificationService.markAsRead(
    req.validateData.params.id,
    req.user
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Notification marked as read", notification));
});

const markAllAsRead = asyncHandler(async (req, res) => {
  const result = await notificationService.markAllAsRead(req.user.id);
  res
    .status(200)
    .json(new ApiResponse(200, "All notifications marked as read", result));
});

const deleteNotification = asyncHandler(async (req, res) => {
  const deleted = await notificationService.deleteNotification(
    req.validateData.params.id,
    req.user
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Notification deleted successfully", deleted));
});

module.exports = {
  createNotification,
  getUserNotifications,
  getNotificationById,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};
