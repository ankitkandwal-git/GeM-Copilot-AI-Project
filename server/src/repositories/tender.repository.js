const pool = require("../config/db.js");

const getLastTenderNumberForYear = async (yearPrefix) => {
  const result = await pool.query(
    `SELECT tender_number
     FROM tenders
     WHERE tender_number LIKE $1
     ORDER BY id DESC
     LIMIT 1`,
    [`${yearPrefix}%`]
  );
  return result.rows[0]?.tender_number || null;
};

const createTender = async ({
  tender_number,
  title,
  description,
  department,
  estimated_value,
  bid_start_date,
  bid_end_date,
  status,
  created_by,
}) => {
  const result = await pool.query(
    `INSERT INTO tenders (
       tender_number,
       title,
       description,
       department,
       estimated_value,
       bid_start_date,
       bid_end_date,
       status,
       created_by
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [
      tender_number,
      title,
      description,
      department,
      estimated_value,
      bid_start_date,
      bid_end_date,
      status,
      created_by,
    ]
  );
  return result.rows[0];
};

const findAllTenders = async () => {
  const result = await pool.query(
    `SELECT *
     FROM tenders
     WHERE deleted_at IS NULL
     ORDER BY created_at DESC`
  );
  return result.rows;
};

const findTenderById = async (id) => {
  const result = await pool.query(
    `SELECT *
     FROM tenders
     WHERE id = $1 AND deleted_at IS NULL`,
    [id]
  );
  return result.rows[0] || null;
};

const updateTender = async (id, fields) => {
  const keys = Object.keys(fields);
  const setClauses = keys.map((key, idx) => `${key} = $${idx + 1}`);
  const values = keys.map((key) => fields[key]);

  const result = await pool.query(
    `UPDATE tenders
     SET ${setClauses.join(", ")},
         updated_at = NOW()
     WHERE id = $${keys.length + 1} AND deleted_at IS NULL
     RETURNING *`,
    [...values, id]
  );
  return result.rows[0] || null;
};

const updateTenderStatus = async (id, status) => {
  const result = await pool.query(
    `UPDATE tenders
     SET status = $1,
         updated_at = NOW()
     WHERE id = $2 AND deleted_at IS NULL
     RETURNING *`,
    [status, id]
  );
  return result.rows[0] || null;
};

const softDeleteTender = async (id) => {
  const result = await pool.query(
    `UPDATE tenders
     SET deleted_at = NOW(),
         updated_at = NOW()
     WHERE id = $1 AND deleted_at IS NULL
     RETURNING *`,
    [id]
  );
  return result.rows[0] || null;
};

module.exports = {
  getLastTenderNumberForYear,
  createTender,
  findAllTenders,
  findTenderById,
  updateTender,
  updateTenderStatus,
  softDeleteTender,
};
