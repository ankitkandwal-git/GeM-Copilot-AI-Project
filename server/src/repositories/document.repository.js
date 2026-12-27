const pool = require("../config/db.js");

const createDocument = async ({
  tender_id,
  uploaded_by,
  original_filename,
  stored_filename,
  file_type,
  file_size,
  storage_path,
  extracted_text,
}) => {
  const result = await pool.query(
    `INSERT INTO documents (
       tender_id,
       uploaded_by,
       original_filename,
       stored_filename,
       file_type,
       file_size,
       storage_path,
       extracted_text
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id, tender_id, uploaded_by, original_filename, stored_filename, file_type, file_size, storage_path, version, created_at, updated_at`,
    [
      tender_id,
      uploaded_by,
      original_filename,
      stored_filename,
      file_type,
      file_size,
      storage_path,
      extracted_text,
    ]
  );
  return result.rows[0];
};

const findDocumentById = async (id) => {
  const result = await pool.query(
    `SELECT id, tender_id, uploaded_by, original_filename, stored_filename, file_type, file_size, storage_path, version, created_at, updated_at
     FROM documents
     WHERE id = $1 AND deleted_at IS NULL`,
    [id]
  );
  return result.rows[0] || null;
};

const findDocumentTextById = async (id) => {
  const result = await pool.query(
    `SELECT id, original_filename, file_type, extracted_text
     FROM documents
     WHERE id = $1 AND deleted_at IS NULL`,
    [id]
  );
  return result.rows[0] || null;
};

const findDocumentsByTenderId = async (tenderId) => {
  const result = await pool.query(
    `SELECT id, tender_id, uploaded_by, original_filename, stored_filename, file_type, file_size, version, created_at, updated_at
     FROM documents
     WHERE tender_id = $1 AND deleted_at IS NULL
     ORDER BY created_at DESC`,
    [tenderId]
  );
  return result.rows;
};

const softDeleteDocument = async (id) => {
  const result = await pool.query(
    `UPDATE documents
     SET deleted_at = NOW(),
         updated_at = NOW()
     WHERE id = $1 AND deleted_at IS NULL
     RETURNING id, tender_id, original_filename, deleted_at`,
    [id]
  );
  return result.rows[0] || null;
};

module.exports = {
  createDocument,
  findDocumentById,
  findDocumentTextById,
  findDocumentsByTenderId,
  softDeleteDocument,
};
