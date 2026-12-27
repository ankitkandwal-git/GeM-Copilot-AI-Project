const pool = require("../config/db.js");

const getLastBidNumberForYear = async (yearPrefix) => {
  const result = await pool.query(
    `SELECT bid_number
     FROM bids
     WHERE bid_number LIKE $1
     ORDER BY id DESC
     LIMIT 1`,
    [`${yearPrefix}%`]
  );
  return result.rows[0]?.bid_number || null;
};

const findDuplicateBid = async (tenderId, vendorId) => {
  const result = await pool.query(
    `SELECT id
     FROM bids
     WHERE tender_id = $1 AND vendor_id = $2 AND deleted_at IS NULL
     LIMIT 1`,
    [tenderId, vendorId]
  );
  return result.rows[0] || null;
};

const createBid = async (data) => {
  const keys = Object.keys(data);
  const placeholders = keys.map((_, idx) => `$${idx + 1}`);
  const values = keys.map((key) => data[key]);

  const result = await pool.query(
    `INSERT INTO bids (${keys.join(", ")})
     VALUES (${placeholders.join(", ")})
     RETURNING *`,
    values
  );
  return result.rows[0];
};

const findAllBids = async ({ vendorCreatedBy = null } = {}) => {
  if (vendorCreatedBy !== null) {
    const result = await pool.query(
      `SELECT b.*
       FROM bids b
       INNER JOIN vendors v ON b.vendor_id = v.id
       WHERE b.deleted_at IS NULL AND v.created_by = $1
       ORDER BY b.created_at DESC`,
      [vendorCreatedBy]
    );
    return result.rows;
  }

  const result = await pool.query(
    `SELECT *
     FROM bids
     WHERE deleted_at IS NULL
     ORDER BY created_at DESC`
  );
  return result.rows;
};

const findBidById = async (id) => {
  const result = await pool.query(
    `SELECT b.*, v.created_by AS vendor_owner_id
     FROM bids b
     INNER JOIN vendors v ON b.vendor_id = v.id
     WHERE b.id = $1 AND b.deleted_at IS NULL`,
    [id]
  );
  return result.rows[0] || null;
};

const updateBid = async (id, fields) => {
  const keys = Object.keys(fields);
  const setClauses = keys.map((key, idx) => `${key} = $${idx + 1}`);
  const values = keys.map((key) => fields[key]);

  const result = await pool.query(
    `UPDATE bids
     SET ${setClauses.join(", ")},
         updated_at = NOW()
     WHERE id = $${keys.length + 1} AND deleted_at IS NULL
     RETURNING *`,
    [...values, id]
  );
  return result.rows[0] || null;
};

const updateBidStatus = async (id, status, setSubmittedAt = false) => {
  const submittedClause = setSubmittedAt ? ", submitted_at = NOW()" : "";
  const result = await pool.query(
    `UPDATE bids
     SET status = $1${submittedClause},
         updated_at = NOW()
     WHERE id = $2 AND deleted_at IS NULL
     RETURNING *`,
    [status, id]
  );
  return result.rows[0] || null;
};

const softDeleteBid = async (id) => {
  const result = await pool.query(
    `UPDATE bids
     SET deleted_at = NOW(),
         updated_at = NOW()
     WHERE id = $1 AND deleted_at IS NULL
     RETURNING *`,
    [id]
  );
  return result.rows[0] || null;
};

module.exports = {
  getLastBidNumberForYear,
  findDuplicateBid,
  createBid,
  findAllBids,
  findBidById,
  updateBid,
  updateBidStatus,
  softDeleteBid,
};
