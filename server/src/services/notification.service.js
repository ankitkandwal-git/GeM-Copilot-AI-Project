const ApiError = require("../utils/ApiError.js");
const { NOTIFICATION_CHANNEL } = require("../constants/notificationType.js");
const { getTransporter, getDefaultFrom } = require("../config/mail.js");
const notificationRepository = require("../repositories/notification.repository.js");
const { findUserById } = require("../repositories/user.repositories.js");

const sendEmail = async ({ to, subject, text, html }) => {
  if (!process.env.SMTP_HOST || !to) {
    return { sent: false, reason: "SMTP not configured or recipient missing" };
  }

  try {
    const transporter = getTransporter();
    const info = await transporter.sendMail({
      from: getDefaultFrom(),
      to,
      subject,
      text,
      html: html || `<p>${text}</p>`,
    });
    return { sent: true, messageId: info.messageId };
  } catch (err) {
    throw new ApiError(502, `Failed to send email: ${err.message}`);
  }
};

const createNotification = async ({
  user_id,
  title,
  message,
  type,
  channel = NOTIFICATION_CHANNEL.IN_APP,
  metadata = {},
}) => {
  const user = await findUserById(user_id);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  let notification = null;
  if (
    channel === NOTIFICATION_CHANNEL.IN_APP ||
    channel === NOTIFICATION_CHANNEL.BOTH
  ) {
    notification = await notificationRepository.createNotification({
      user_id,
      title,
      message,
      type,
      channel,
      metadata,
    });
  }

  let emailResult = null;
  if (
    channel === NOTIFICATION_CHANNEL.EMAIL ||
    channel === NOTIFICATION_CHANNEL.BOTH
  ) {
    emailResult = await sendEmail({
      to: user.email,
      subject: title,
      text: message,
    });
  }

  return { notification, email: emailResult };
};

const getUserNotifications = async (userId) => {
  return notificationRepository.findUserNotifications(userId);
};

const getNotificationById = async (id, user) => {
  const notification = await notificationRepository.findNotificationById(id);
  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }
  if (notification.user_id !== user.id && user.role_name !== "Admin") {
    throw new ApiError(
      403,
      "Forbidden: You can only access your own notifications"
    );
  }
  return notification;
};

const markAsRead = async (id, user) => {
  await getNotificationById(id, user);
  const updated = await notificationRepository.markAsRead(id, user.id);
  if (!updated) {
    throw new ApiError(404, "Notification not found");
  }
  return updated;
};

const markAllAsRead = async (userId) => {
  const updatedCount = await notificationRepository.markAllAsRead(userId);
  return { updatedCount };
};

const deleteNotification = async (id, user) => {
  await getNotificationById(id, user);
  const deleted = await notificationRepository.softDeleteNotification(
    id,
    user.id
  );
  if (!deleted) {
    throw new ApiError(404, "Notification not found");
  }
  return deleted;
};

module.exports = {
  createNotification,
  sendEmail,
  getUserNotifications,
  getNotificationById,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};
