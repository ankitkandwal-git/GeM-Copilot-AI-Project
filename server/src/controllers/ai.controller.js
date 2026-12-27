const asyncHandler = require("./asyncHandler.js");
const ApiResponse = require("../utils/ApiResponse.js");
const aiService = require("../services/ai.service.js");

const summarizeTender = asyncHandler(async (req, res) => {
  const { tenderId } = req.validateData.body;
  const result = await aiService.summarizeTender(tenderId);
  res
    .status(200)
    .json(new ApiResponse(200, "Tender summarized successfully", result));
});

const explainClause = asyncHandler(async (req, res) => {
  const { clause } = req.validateData.body;
  const result = await aiService.explainClause(clause);
  res
    .status(200)
    .json(new ApiResponse(200, "Clause explained successfully", result));
});

const checkEligibility = asyncHandler(async (req, res) => {
  const { tenderId, vendorId } = req.validateData.body;
  const result = await aiService.checkEligibility(tenderId, vendorId);
  res
    .status(200)
    .json(new ApiResponse(200, "Eligibility check completed", result));
});

const askCopilot = asyncHandler(async (req, res) => {
  const { question } = req.validateData.body;
  const result = await aiService.askCopilot(question);
  res
    .status(200)
    .json(new ApiResponse(200, "Response generated successfully", result));
});

module.exports = {
  summarizeTender,
  explainClause,
  checkEligibility,
  askCopilot,
};
