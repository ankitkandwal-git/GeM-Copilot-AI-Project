const { z } = require("zod");
const {
  NOTIFICATION_TYPE_VALUES,
  NOTIFICATION_CHANNEL_VALUES,
  NOTIFICATION_CHANNEL,
} = require("../constants/notificationType.js");

const positiveId = (label) =>
  z.coerce
    .number({ invalid_type_error: `${label} must be a number` })
    .int(`${label} must be an integer`)
    .positive(`${label} must be positive`);

const createNotificationSchema = z.object({
  body: z.object({
    user_id: positiveId("user_id").optional(),
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(255, "Title cannot exceed 255 characters"),
    message: z
      .string()
      .trim()
      .min(3, "Message must be at least 3 characters")
      .max(2000, "Message cannot exceed 2000 characters"),
    type: z.enum(NOTIFICATION_TYPE_VALUES),
    channel: z
      .enum(NOTIFICATION_CHANNEL_VALUES)
      .default(NOTIFICATION_CHANNEL.IN_APP),
    metadata: z.record(z.string(), z.any()).optional(),
  }),
});

const notificationIdSchema = z.object({
  params: z.object({
    id: positiveId("id"),
  }),
});

module.exports = {
  createNotificationSchema,
  notificationIdSchema,
};
