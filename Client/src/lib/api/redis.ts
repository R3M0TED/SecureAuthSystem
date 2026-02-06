import Redis from "ioredis";

declare global {
  var redis: Redis | undefined;
}

export const redis =
  global.redis ??
  new Redis({
    host: process.env.REDIS_HOST ?? "127.0.0.1",
    port: Number(process.env.REDIS_PORT ?? 6379),
  });

if (process.env.NODE_ENV !== "production") {
  global.redis = redis;
}
