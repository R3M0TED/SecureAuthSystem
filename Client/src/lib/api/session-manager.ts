import { redis } from "@/lib/api/redis";

export type Session = {
  accessToken: string;
  accessExpiresAt: number;
  refreshExpiresAt: number;
  userId: string;
};

export async function saveRedisSession(sessionId: string, session: Session) {
const now = Date.now();
const ttlSeconds = Math.floor((session.refreshExpiresAt - now) / 1000) + 5; // 5s buffer
  if (ttlSeconds <= 0) {
    return;
  }

  await redis.set(
    `session:${sessionId}`,
    JSON.stringify(session),
    "EX",
    ttlSeconds
  );
}

export async function getRedisSession(
  sessionId: string
): Promise<Session | null> {
  const raw = await redis.get(`session:${sessionId}`);

  return raw ? (JSON.parse(raw) as Session) : null;
}

export async function deleteRedisSession(sessionId: string) {
  await redis.del(`session:${sessionId}`);
}