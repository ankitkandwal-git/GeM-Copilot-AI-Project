const { ZodError } = require("zod");

const errorHandler = (err, req, res, next) => {
  // 1. Zod validation errors (supports both Zod v4 err.issues and Zod v3 err.errors)
  if (err instanceof ZodError || err?.name === "ZodError") {
    const rawIssues = Array.isArray(err.issues)
      ? err.issues
      : Array.isArray(err.errors)
      ? err.errors
      : [];

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: rawIssues.map((issue) => ({
        field: Array.isArray(issue.path) ? issue.path.join(".") : "",
        message: issue.message || "Invalid value",
      })),
    });
  }

  // 2. JWT errors
  if (err?.name === "TokenExpiredError") {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Token has expired",
    });
  }

  if (err?.name === "JsonWebTokenError") {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid token",
    });
  }

  // 3. Common PostgreSQL errors
  if (err?.code === "23505") {
    return res.status(409).json({
      success: false,
      message: "Duplicate record already exists",
    });
  }

  if (err?.code === "23503") {
    return res.status(400).json({
      success: false,
      message: "Invalid reference ID (foreign key constraint failed)",
    });
  }

  if (err?.code === "22P02") {
    return res.status(400).json({
      success: false,
      message: "Invalid input syntax",
    });
  }

  // 4. ApiError and fallback unknown errors
  const statusCode = err?.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: err?.message || "Internal Server Error",
  });
};

module.exports = errorHandler;
