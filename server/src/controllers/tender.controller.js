const asyncHandler = require("./asyncHandler.js");
const ApiResponse = require("../utils/ApiResponse.js");
const tenderService = require("../services/tender.service.js");

const createTender = asyncHandler(async (req, res) => {
  const tender = await tenderService.createTender(
    req.validateData.body,
    req.user.id
  );
  res
    .status(201)
    .json(new ApiResponse(201, "Tender created successfully", tender));
});

const getAllTenders = asyncHandler(async (req, res) => {
  const tenders = await tenderService.getAllTenders();
  res
    .status(200)
    .json(new ApiResponse(200, "Tenders fetched successfully", tenders));
});

const getTenderById = asyncHandler(async (req, res) => {
  const tender = await tenderService.getTenderById(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Tender fetched successfully", tender));
});

const updateTender = asyncHandler(async (req, res) => {
  const tender = await tenderService.updateTender(
    req.validateData.params.id,
    req.validateData.body
  );
  res
    .status(200)
    .json(new ApiResponse(200, "Tender updated successfully", tender));
});

const publishTender = asyncHandler(async (req, res) => {
  const tender = await tenderService.publishTender(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Tender published successfully", tender));
});

const closeTender = asyncHandler(async (req, res) => {
  const tender = await tenderService.closeTender(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Tender closed successfully", tender));
});

const deleteTender = asyncHandler(async (req, res) => {
  const tender = await tenderService.deleteTender(req.validateData.params.id);
  res
    .status(200)
    .json(new ApiResponse(200, "Tender deleted successfully", tender));
});

module.exports = {
  createTender,
  getAllTenders,
  getTenderById,
  updateTender,
  publishTender,
  closeTender,
  deleteTender,
};
