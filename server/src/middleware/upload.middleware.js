const multer = require("multer");
const { upload } = require("../config/storage.js");
const ApiError = require("../utils/ApiError.js");

const uploadSingleDocument = (req, res, next) => {
  const single = upload.single("file");

  single(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return next(new ApiError(400, "File size exceeds maximum limit of 20 MB"));
      }
      return next(new ApiError(400, `Upload error: ${err.message}`));
    }

    return next(err);
  });
};

module.exports = uploadSingleDocument;
