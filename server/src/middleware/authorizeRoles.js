const ApiError = require("../utils/ApiError.js");

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // Ensure authentication middleware ran first
    if (!req.user) {
      return next(new ApiError(401, "Unauthorized: Authentication required"));
    }

    // Check if the authenticated user's role is in the allowed list
    if (!allowedRoles.includes(req.user.role_name)) {
      return next(
        new ApiError(
          403,
          `Forbidden: Role '${req.user.role_name}' does not have access to this resource`
        )
      );
    }

    return next();
  };
};

module.exports = authorizeRoles;
