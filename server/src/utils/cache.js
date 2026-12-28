const { getRedisClient } = require("../config/redis.js");

const DEFAULT_TTL_SECONDS = 300; // 5 minutes
const CACHE_TIMEOUT_MS = 300;

const withTimeout = (promise, ms = CACHE_TIMEOUT_MS) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Redis cache timeout")),
      ms
    );
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });

const getReadyClient = () => {
  const client = getRedisClient();
  // Skip cache immediately if Redis is not connected/ready so requests never hang
  if (!client || client.status !== "ready") {
    return null;
  }
  return client;
};

const getCache = async (key) => {
  const client = getReadyClient();
  if (!client) return null;

  try {
    const raw = await withTimeout(client.get(key));
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn(`Cache GET failed for key "${key}":`, err.message);
    return null;
  }
};

const setCache = async (key, value, ttlSeconds = DEFAULT_TTL_SECONDS) => {
  const client = getReadyClient();
  if (!client) return;

  try {
    await withTimeout(client.set(key, JSON.stringify(value), "EX", ttlSeconds));
  } catch (err) {
    console.warn(`Cache SET failed for key "${key}":`, err.message);
  }
};

const deleteCache = async (...keys) => {
  if (!keys.length) return;
  const client = getReadyClient();
  if (!client) return;

  try {
    await withTimeout(client.del(...keys));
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
