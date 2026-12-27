const IORedis = require("ioredis");

let redisClient = null;

const getRedisClient = () => {
  if (!redisClient) {
    redisClient = new IORedis({
      host: process.env.REDIS_HOST || "127.0.0.1",
      port: Number(process.env.REDIS_PORT) || 6379,
      password: process.env.REDIS_PASSWORD || undefined,
      maxRetriesPerRequest: null,
      retryStrategy(times) {
        const delay = Math.min(times * 200, 3000);
        return delay;
      },
    });

    redisClient.on("connect", () => {
      console.log("Redis connected");
    });

    redisClient.on("ready", () => {
      console.log("Redis ready");
    });

    redisClient.on("error", (err) => {
      console.error("Redis error:", err.message);
    });

    redisClient.on("reconnecting", () => {
      console.warn("Redis reconnecting...");
    });
  }

  return redisClient;
};

module.exports = {
  getRedisClient,
};
