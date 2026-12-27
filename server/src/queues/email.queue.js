const { Queue } = require("bullmq");
const { connection, DEFAULT_JOB_OPTIONS } = require("../config/bullmq.js");

const emailQueue = new Queue("email-queue", {
  connection,
  defaultJobOptions: DEFAULT_JOB_OPTIONS,
});

module.exports = emailQueue;
