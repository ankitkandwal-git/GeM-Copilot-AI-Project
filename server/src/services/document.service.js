const fs = require("fs");
const path = require("path");
const ApiError = require("../utils/ApiError.js");
const extractTextFromFile = require("../utils/extractText.js");
const documentRepository = require("../repositories/document.repository.js");
const tenderRepository = require("../repositories/tender.repository.js");

const removeFileSafely = (filePath) => {
  if (!filePath) return;
  try {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch {
    // Ignore cleanup errors
  }
};

const uploadDocument = async ({ file, tenderId, userId }) => {
  if (!file) {
    throw new ApiError(400, "Document file is required");
  }

  const tender = await tenderRepository.findTenderById(tenderId);
  if (!tender) {
    removeFileSafely(file.path);
    throw new ApiError(404, "Tender not found");
  }

  const fileType = path.extname(file.originalname).toLowerCase().replace(".", "");

  let extractedText = "";
  try {
    extractedText = await extractTextFromFile(file.path, fileType);
  } catch (err) {
    removeFileSafely(file.path);
    throw err;
  }

  try {
    return await documentRepository.createDocument({
      tender_id: tenderId,
      uploaded_by: userId,
      original_filename: path.basename(file.originalname),
      stored_filename: file.filename,
      file_type: fileType,
      file_size: file.size,
      storage_path: file.path,
      extracted_text: extractedText,
    });
  } catch (err) {
    removeFileSafely(file.path);
    throw err;
  }
};

const getDocumentById = async (id) => {
  const doc = await documentRepository.findDocumentById(id);
  if (!doc) {
    throw new ApiError(404, "Document not found");
  }
  return doc;
};

const getDocumentTextById = async (id) => {
  const doc = await documentRepository.findDocumentTextById(id);
  if (!doc) {
    throw new ApiError(404, "Document not found");
  }
  return doc;
};

const getDocumentsByTenderId = async (tenderId) => {
  const tender = await tenderRepository.findTenderById(tenderId);
  if (!tender) {
    throw new ApiError(404, "Tender not found");
  }
  return documentRepository.findDocumentsByTenderId(tenderId);
};

const deleteDocument = async (id) => {
  const doc = await documentRepository.softDeleteDocument(id);
  if (!doc) {
    throw new ApiError(404, "Document not found");
  }
  return doc;
};

module.exports = {
  uploadDocument,
  getDocumentById,
  getDocumentTextById,
  getDocumentsByTenderId,
  deleteDocument,
};
