const { Worker } = require("bullmq");
const { connection } = require("../config/bullmq.js");
const extractTextFromFile = require("../utils/extractText.js");

const documentWorker = new Worker(
  "document-queue",
  async (job) => {
    console.log(`[document-worker] Job started: ${job.id} (${job.name})`);
    const { filePath, fileType } = job.data;
    const text = await extractTextFromFile(filePath, fileType);
    return { extractedLength: text.length };
  },
  { connection }
);

documentWorker.on("completed", (job) => {
  console.log(`[document-worker] Job completed: ${job.id} (${job.name})`);
});

documentWorker.on("failed", (job, err) => {
  console.error(
    `[document-worker] Job failed: ${job?.id} (attempt ${job?.attemptsMade}):`,
    err.message
  );
});

module.exports = documentWorker;
