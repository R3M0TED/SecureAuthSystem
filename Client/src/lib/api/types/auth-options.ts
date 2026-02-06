// lib/api/types/auth-options.ts
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { serverApiPost } from "@/lib/api/helpers/server-api-methods";
import { PostAuthenticationRequestDto } from "@/lib/api/dtos/authentication/requests/post-authentication-request-dto";
import { PostAuthenticationResponseDto } from "@/lib/api/dtos/authentication/responses/post-authentication-response-dto";
import { PostRefreshTokenRequestDto } from "@/lib/api/dtos/authentication/requests/post-refresh-token-request-dto";
import { PostRefreshTokenResponseDto } from "@/lib/api/dtos/authentication/responses/post-refresh-token-response-dto";
import { getRedisSession, saveRedisSession } from "../session-manager";
import memoize from "memoize";

const refreshToken = memoize(
  async (sessionId: string) => {
    const body: PostRefreshTokenRequestDto = {
      sessionId: sessionId,
    };
    const response = await serverApiPost<
      PostRefreshTokenResponseDto,
      PostRefreshTokenRequestDto
    >("/auth/refresh", body, { auth: false, service: "authentication" });

    return response;
  },
  { maxAge: 10_000 }
);

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

        const response = await serverApiPost<
          PostAuthenticationResponseDto,
          PostAuthenticationRequestDto
        >(
          "/auth/login",
          { username: credentials.username, password: credentials.password },
          { auth: false, service: "authentication" }
        );

        if (response.status == 200) {
          saveRedisSession(response.sessionId, {
            accessToken: response.accessToken,
            accessExpiresAt: response.accessExpiresAt,
            refreshExpiresAt: response.refreshExpiresAt,
            userId: response.userId,
          });
        }

        return {
          id: response.userId.toString(),
          sessionId: response.sessionId,
        };
      },
    }),
  ],

  session: { strategy: "jwt", maxAge: 2592000 },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user && account) {
        token.sessionId = user.sessionId;

        return token;
      }

      if (!token.sessionId) {
        return token;
      }

      const redisSession = await getRedisSession(token.sessionId);

      if (!redisSession || Date.now() >= redisSession.accessExpiresAt - 5_000) {
        const response = await refreshToken(token.sessionId);
        token.sessionId = response.sessionId;
        await saveRedisSession(response.sessionId, {
          accessToken: response.accessToken,
          accessExpiresAt: response.accessExpiresAt,
          refreshExpiresAt: response.refreshExpiresAt,
          userId: response.userId,
        });
      }

      return token;
    },

    async session({ session, token }) {
      session.sessionId = token.sessionId;
      return session;
    },
  },
};
