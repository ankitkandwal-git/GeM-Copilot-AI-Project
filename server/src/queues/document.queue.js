const { Queue } = require("bullmq");
const { connection, DEFAULT_JOB_OPTIONS } = require("../config/bullmq.js");

const documentQueue = new Queue("document-queue", {
  connection,
  defaultJobOptions: DEFAULT_JOB_OPTIONS,
});

module.exports = documentQueue;
