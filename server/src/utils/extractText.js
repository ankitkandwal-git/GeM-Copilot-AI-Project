const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const ApiError = require("./ApiError.js");

const extractTextFromFile = async (filePath, fileType) => {
  try {
    if (fileType === "pdf") {
      const buffer = fs.readFileSync(filePath);
      const data = await pdfParse(buffer);
      return (data.text || "").trim();
    }

    if (fileType === "docx") {
      const result = await mammoth.extractRawText({ path: filePath });
      return (result.value || "").trim();
    }

    // Legacy .doc binary format is not supported by mammoth
    return "";
  } catch (err) {
    throw new ApiError(
      500,
      `Failed to extract text from ${fileType.toUpperCase()} document: ${err.message}`
    );
  }
};

module.exports = extractTextFromFile;
