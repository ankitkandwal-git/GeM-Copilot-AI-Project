const { getRedisClient } = require("../config/redis.js");

const DEFAULT_TTL_SECONDS = 300; // 5 minutes

const getCache = async (key) => {
  try {
    const client = getRedisClient();
    const raw = await client.get(key);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn(`Cache GET failed for key "${key}":`, err.message);
    return null;
  }
};

const setCache = async (key, value, ttlSeconds = DEFAULT_TTL_SECONDS) => {
  try {
    const client = getRedisClient();
    await client.set(key, JSON.stringify(value), "EX", ttlSeconds);
  } catch (err) {
    console.warn(`Cache SET failed for key "${key}":`, err.message);
  }
};

const deleteCache = async (...keys) => {
  if (!keys.length) return;
  try {
    const client = getRedisClient();
    await client.del(...keys);
  } catch (err) {
    console.warn(`Cache DEL failed for keys "${keys.join(", ")}":`, err.message);
  }
};

module.exports = {
  DEFAULT_TTL_SECONDS,
  getCache,
  setCache,
  deleteCache,
};
