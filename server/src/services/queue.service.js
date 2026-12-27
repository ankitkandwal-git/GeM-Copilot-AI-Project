const emailQueue = require("../queues/email.queue.js");
const aiQueue = require("../queues/ai.queue.js");
const documentQueue = require("../queues/document.queue.js");

const addEmailJob = async (name, data, options = {}) => {
  try {
    return await emailQueue.add(name, data, options);
  } catch (err) {
    console.error(`[queue-service] Failed to enqueue email job "${name}":`, err.message);
    return null;
  }
};

const addAIJob = async (name, data, options = {}) => {
  try {
    return await aiQueue.add(name, data, options);
  } catch (err) {
    console.error(`[queue-service] Failed to enqueue AI job "${name}":`, err.message);
    return null;
  }
};

const addDocumentJob = async (name, data, options = {}) => {
  try {
    return await documentQueue.add(name, data, options);
  } catch (err) {
    console.error(`[queue-service] Failed to enqueue document job "${name}":`, err.message);
    return null;
  }
};

module.exports = {
  addEmailJob,
  addAIJob,
  addDocumentJob,
};
