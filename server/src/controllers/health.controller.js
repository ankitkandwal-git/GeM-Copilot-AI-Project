const healthCheck = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running successfully.",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
};

module.exports = { healthCheck };
