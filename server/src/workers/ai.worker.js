const { Worker } = require("bullmq");
const { connection } = require("../config/bullmq.js");
const aiService = require("../services/ai.service.js");

const aiWorker = new Worker(
  "ai-queue",
  async (job) => {
    console.log(`[ai-worker] Job started: ${job.id} (${job.name})`);

    switch (job.name) {
      case "summarize-tender":
        return aiService.summarizeTender(job.data.tenderId);
      case "explain-clause":
        return aiService.explainClause(job.data.clause);
      case "eligibility-check":
        return aiService.checkEligibility(job.data.tenderId, job.data.vendorId);
      default:
        throw new Error(`Unsupported AI job type: ${job.name}`);
    }
  },
  { connection }
);

aiWorker.on("completed", (job) => {
  console.log(`[ai-worker] Job completed: ${job.id} (${job.name})`);
});

aiWorker.on("failed", (job, err) => {
  console.error(
    `[ai-worker] Job failed: ${job?.id} (attempt ${job?.attemptsMade}):`,
    err.message
  );
});

module.exports = aiWorker;
