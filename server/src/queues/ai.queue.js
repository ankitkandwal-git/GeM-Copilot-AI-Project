const { Queue } = require("bullmq");
const { connection, DEFAULT_JOB_OPTIONS } = require("../config/bullmq.js");

const aiQueue = new Queue("ai-queue", {
  connection,
  defaultJobOptions: DEFAULT_JOB_OPTIONS,
});

module.exports = aiQueue;
