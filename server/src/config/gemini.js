const { GoogleGenerativeAI } = require("@google/generative-ai");
const ApiError = require("../utils/ApiError.js");

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const GEMINI_TIMEOUT_MS = Number(process.env.GEMINI_TIMEOUT_MS) || 30000;

let modelInstance = null;

const getGeminiModel = () => {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new ApiError(500, "Gemini API key (GOOGLE_API_KEY) is not configured");
  }

  if (!modelInstance) {
    const genAI = new GoogleGenerativeAI(apiKey);
    modelInstance = genAI.getGenerativeModel({ model: GEMINI_MODEL });
  }

  return modelInstance;
};

const generateWithGemini = async (prompt) => {
  const model = getGeminiModel();

  let timeoutId;
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new ApiError(504, "Gemini AI request timed out"));
    }, GEMINI_TIMEOUT_MS);
  });

  try {
    const result = await Promise.race([
      model.generateContent(prompt),
      timeoutPromise,
    ]);
    return result.response.text();
  } catch (err) {
    if (err instanceof ApiError) throw err;

    const msg = (err?.message || "").toLowerCase();
    if (msg.includes("quota") || msg.includes("429") || msg.includes("rate limit")) {
      throw new ApiError(429, "Gemini AI quota exceeded. Please try again later.");
    }
    if (msg.includes("api key") || msg.includes("api_key_invalid") || msg.includes("401")) {
      throw new ApiError(401, "Invalid Gemini API key");
    }

    throw new ApiError(502, `Gemini AI error: ${err?.message || "Unknown failure"}`);
  } finally {
    clearTimeout(timeoutId);
  }
};

module.exports = {
  getGeminiModel,
  generateWithGemini,
};
