const ApiError = require("../utils/ApiError.js");
const { generateWithGemini } = require("../config/gemini.js");
const tenderRepository = require("../repositories/tender.repository.js");
const vendorRepository = require("../repositories/vendor.repository.js");
const {
  buildSummarizeTenderPrompt,
  buildExplainClausePrompt,
  buildEligibilityCheckPrompt,
  buildAskCopilotPrompt,
} = require("../utils/promptTemplates.js");

const parseJsonResponse = (rawText) => {
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    return { raw_response: rawText };
  }
};

const summarizeTender = async (tenderId) => {
  const tender = await tenderRepository.findTenderById(tenderId);
  if (!tender) {
    throw new ApiError(404, "Tender not found");
  }

  const prompt = buildSummarizeTenderPrompt(tender);
  const raw = await generateWithGemini(prompt);
  return parseJsonResponse(raw);
};

const explainClause = async (clause) => {
  const prompt = buildExplainClausePrompt(clause);
  const raw = await generateWithGemini(prompt);
  return parseJsonResponse(raw);
};

const checkEligibility = async (tenderId, vendorId) => {
  const [tender, vendor] = await Promise.all([
    tenderRepository.findTenderById(tenderId),
    vendorRepository.findVendorById(vendorId),
  ]);

  if (!tender) {
    throw new ApiError(404, "Tender not found");
  }
  if (!vendor) {
    throw new ApiError(404, "Vendor not found");
  }

  const prompt = buildEligibilityCheckPrompt(tender, vendor);
  const raw = await generateWithGemini(prompt);
  return parseJsonResponse(raw);
};

const askCopilot = async (question) => {
  const prompt = buildAskCopilotPrompt(question);
  const answer = await generateWithGemini(prompt);
  return { answer };
};

module.exports = {
  summarizeTender,
  explainClause,
  checkEligibility,
  askCopilot,
};
