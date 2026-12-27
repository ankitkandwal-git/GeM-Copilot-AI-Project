const asyncHandler = require("./asyncHandler.js");
const ApiResponse = require("../utils/ApiResponse.js");
const documentService = require("../services/document.service.js");

const uploadDocument = asyncHandler(async (req, res) => {
  const doc = await documentService.uploadDocument({
    file: req.file,
    tenderId: req.validateData.body.tenderId,
    userId: req.user.id,
  });

  res
    .status(201)
    .json(new ApiResponse(201, "Document uploaded successfully", doc));
});

const getDocumentById = asyncHandler(async (req, res) => {
  const doc = await documentService.getDocumentById(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Document metadata fetched successfully", doc));
});

const getDocumentText = asyncHandler(async (req, res) => {
  const doc = await documentService.getDocumentTextById(
    req.validateData.params.id
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Extracted text fetched successfully", doc));
});

const getDocumentsByTenderId = asyncHandler(async (req, res) => {
  const docs = await documentService.getDocumentsByTenderId(
    req.validateData.params.tenderId
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Tender documents fetched successfully", docs));
});

const deleteDocument = asyncHandler(async (req, res) => {
  const doc = await documentService.deleteDocument(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Document deleted successfully", doc));
});

module.exports = {
  uploadDocument,
  getDocumentById,
  getDocumentText,
  getDocumentsByTenderId,
  deleteDocument,
};
