const pool = require("../config/db.js");

const getLastVendorCodeForYear = async (yearPrefix) => {
  const result = await pool.query(
    `SELECT vendor_code
     FROM vendors
     WHERE vendor_code LIKE $1
     ORDER BY id DESC
     LIMIT 1`,
    [`${yearPrefix}%`]
  );
  return result.rows[0]?.vendor_code || null;
};

const findDuplicateVendor = async ({ gst_number, pan_number, email, excludeId = null }) => {
  const result = await pool.query(
    `SELECT id, gst_number, pan_number, email
     FROM vendors
     WHERE deleted_at IS NULL
       AND (gst_number = $1 OR pan_number = $2 OR LOWER(email) = LOWER($3))
       AND ($4::int IS NULL OR id <> $4::int)
     LIMIT 1`,
    [gst_number, pan_number, email, excludeId]
  );
  return result.rows[0] || null;
};

const createVendor = async (data) => {
  const keys = Object.keys(data);
  const placeholders = keys.map((_, idx) => `$${idx + 1}`);
  const values = keys.map((key) => data[key]);

  const result = await pool.query(
    `INSERT INTO vendors (${keys.join(", ")})
     VALUES (${placeholders.join(", ")})
     RETURNING *`,
    values
  );
  return result.rows[0];
};

const findAllVendors = async ({ createdBy = null } = {}) => {
  if (createdBy !== null) {
    const result = await pool.query(
      `SELECT *
       FROM vendors
       WHERE deleted_at IS NULL AND created_by = $1
       ORDER BY created_at DESC`,
      [createdBy]
    );
    return result.rows;
  }

  const result = await pool.query(
    `SELECT *
     FROM vendors
     WHERE deleted_at IS NULL
     ORDER BY created_at DESC`
  );
  return result.rows;
};

const findVendorById = async (id) => {
  const result = await pool.query(
    `SELECT *
     FROM vendors
     WHERE id = $1 AND deleted_at IS NULL`,
    [id]
  );
  return result.rows[0] || null;
};

const updateVendor = async (id, fields) => {
  const keys = Object.keys(fields);
  const setClauses = keys.map((key, idx) => `${key} = $${idx + 1}`);
  const values = keys.map((key) => fields[key]);

  const result = await pool.query(
    `UPDATE vendors
     SET ${setClauses.join(", ")},
         updated_at = NOW()
     WHERE id = $${keys.length + 1} AND deleted_at IS NULL
     RETURNING *`,
    [...values, id]
  );
  return result.rows[0] || null;
};

const updateVendorStatus = async (id, status) => {
  const result = await pool.query(
    `UPDATE vendors
     SET status = $1,
         updated_at = NOW()
     WHERE id = $2 AND deleted_at IS NULL
     RETURNING *`,
    [status, id]
  );
  return result.rows[0] || null;
};

const softDeleteVendor = async (id) => {
  const result = await pool.query(
    `UPDATE vendors
     SET deleted_at = NOW(),
         updated_at = NOW()
     WHERE id = $1 AND deleted_at IS NULL
     RETURNING *`,
    [id]
  );
  return result.rows[0] || null;
};

const findVendorByUserId = async (userId) => {
  const result = await pool.query(
    `SELECT *
     FROM vendors
     WHERE created_by = $1 AND deleted_at IS NULL
     ORDER BY id DESC
     LIMIT 1`,
    [userId]
  );
  return result.rows[0] || null;
};

module.exports = {
  getLastVendorCodeForYear,
  findDuplicateVendor,
  createVendor,
  findAllVendors,
  findVendorById,
  findVendorByUserId,
  updateVendor,
  updateVendorStatus,
  softDeleteVendor,
};
