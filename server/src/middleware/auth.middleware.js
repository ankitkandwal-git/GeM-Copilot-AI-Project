const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError.js");
const { findUserById } = require("../repositories/user.repositories.js");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // 1. Validate Authorization header presence and "Bearer <token>" format
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Unauthorized: Missing or invalid token format");
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      throw new ApiError(401, "Unauthorized: Token not provided");
    }

    // 2. Verify JWT signature and expiration
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // 3. Fetch latest user state from PostgreSQL via repository layer
    const user = await findUserById(decoded.id);
    if (!user || user.is_active === false) {
      throw new ApiError(401, "Unauthorized: User not found or inactive");
    }

    // 4. Attach authenticated user to request and proceed
    req.user = user;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return next(new ApiError(401, "Unauthorized: Access token has expired"));
    }
    if (err.name === "JsonWebTokenError") {
      return next(new ApiError(401, "Unauthorized: Invalid access token"));
    }
    return next(err);
  }
};

module.exports = authMiddleware;
