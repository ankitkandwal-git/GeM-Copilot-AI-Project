const { Worker } = require("bullmq");
const { connection } = require("../config/bullmq.js");
const { sendEmail } = require("../services/notification.service.js");

const emailWorker = new Worker(
  "email-queue",
  async (job) => {
    console.log(`[email-worker] Job started: ${job.id} (${job.name})`);
    const { to, subject, text, html } = job.data;
    return sendEmail({ to, subject, text, html });
  },
  { connection }
);

emailWorker.on("completed", (job) => {
  console.log(`[email-worker] Job completed: ${job.id} (${job.name})`);
});

emailWorker.on("failed", (job, err) => {
  console.error(
    `[email-worker] Job failed: ${job?.id} (attempt ${job?.attemptsMade}):`,
    err.message
  );
});

module.exports = emailWorker;
