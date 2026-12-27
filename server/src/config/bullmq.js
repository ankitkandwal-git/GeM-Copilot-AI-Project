const { getRedisClient } = require("./redis.js");

const connection = getRedisClient();

const DEFAULT_JOB_OPTIONS = Object.freeze({
  attempts: 3,
  backoff: {
    type: "exponential",
    delay: 2000,
  },
  removeOnComplete: 100,
  removeOnFail: 200,
});

module.exports = {
  connection,
  DEFAULT_JOB_OPTIONS,
};
