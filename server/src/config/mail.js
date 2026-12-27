const nodemailer = require("nodemailer");

let transporterInstance = null;

const getTransporter = () => {
  if (!transporterInstance) {
    const port = Number(process.env.SMTP_PORT) || 587;
    transporterInstance = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            }
          : undefined,
    });
  }

  return transporterInstance;
};

const getDefaultFrom = () => process.env.SMTP_FROM || process.env.SMTP_USER;

module.exports = {
  getTransporter,
  getDefaultFrom,
};
