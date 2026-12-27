const pool = require("../config/db.js");

const createNotification = async ({
  user_id,
  title,
  message,
  type,
  channel = "IN_APP",
  metadata = {},
}) => {
  const result = await pool.query(
    `INSERT INTO notifications (user_id, title, message, type, channel, metadata)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [user_id, title, message, type, channel, JSON.stringify(metadata)]
  );
  return result.rows[0];
};

const findUserNotifications = async (userId) => {
  const result = await pool.query(
    `SELECT *
     FROM notifications
     WHERE user_id = $1 AND deleted_at IS NULL
     ORDER BY created_at DESC`,
    [userId]
  );
  return result.rows;
};

const findNotificationById = async (id) => {
  const result = await pool.query(
    `SELECT *
     FROM notifications
     WHERE id = $1 AND deleted_at IS NULL`,
    [id]
  );
  return result.rows[0] || null;
};

const markAsRead = async (id, userId) => {
  const result = await pool.query(
    `UPDATE notifications
     SET is_read = TRUE,
         updated_at = NOW()
     WHERE id = $1 AND user_id = $2 AND deleted_at IS NULL
     RETURNING *`,
    [id, userId]
  );
  return result.rows[0] || null;
};

const markAllAsRead = async (userId) => {
  const result = await pool.query(
    `UPDATE notifications
     SET is_read = TRUE,
         updated_at = NOW()
     WHERE user_id = $1 AND is_read = FALSE AND deleted_at IS NULL
     RETURNING id`,
    [userId]
  );
  return result.rowCount;
};

const softDeleteNotification = async (id, userId) => {
  const result = await pool.query(
    `UPDATE notifications
     SET deleted_at = NOW(),
         updated_at = NOW()
     WHERE id = $1 AND user_id = $2 AND deleted_at IS NULL
     RETURNING id, title, deleted_at`,
    [id, userId]
  );
  return result.rows[0] || null;
};

module.exports = {
  createNotification,
  findUserNotifications,
  findNotificationById,
  markAsRead,
  markAllAsRead,
  softDeleteNotification,
};
