import { getServerSession } from "next-auth/next";
import { BaseResponseDto } from "@/lib/api/dtos/base-response-dto";
import { authOptions } from "@/lib/api/types/auth-options";
import { ServiceType, ServiceConfig } from "../types/service-config";
import { getRedisSession } from "../session-manager";

const serviceConfig = new ServiceConfig();

interface ApiOptions {
  auth?: boolean;
  service: ServiceType;
}

export async function serverApiGet<T extends BaseResponseDto>(
  endpoint: string,
  options: ApiOptions
): Promise<T> {
  const url = `${serviceConfig.GetServiceUrl(options.service)}${endpoint}`;

  const headers = await buildHeaders(options.auth);
  const res = await fetch(url, { method: "GET", headers });
  return handleResponse<T>(res);
}

export async function serverApiPost<T extends BaseResponseDto, U>(
  endpoint: string,
  body: U,
  options: ApiOptions
): Promise<T> {
  const url = `${serviceConfig.GetServiceUrl(options.service)}${endpoint}`;
  const headers = await buildHeaders(options.auth);

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  return handleResponse<T>(res);
}

export async function serverApiDelete<T extends BaseResponseDto>(
  endpoint: string,
  options: ApiOptions
): Promise<T> {
  const url = `${serviceConfig.GetServiceUrl(options.service)}${endpoint}`;
  const headers = await buildHeaders(options.auth);
  const res = await fetch(url, { method: "DELETE", headers });
  return handleResponse<T>(res);
}

export async function serverApiPatch<T extends BaseResponseDto, U = undefined>(
  endpoint: string,
  body?: U, // body is now optional
  options?: ApiOptions
): Promise<T> {
  const url = `${serviceConfig.GetServiceUrl(options?.service ?? "core")}${endpoint}`;
  const headers = await buildHeaders(options?.auth ?? true);

  const fetchOptions: RequestInit = {
    method: "PATCH",
    headers,
  };

  if (body !== undefined) {
    fetchOptions.body = JSON.stringify(body);
  }

  const res = await fetch(url, fetchOptions);

  return handleResponse<T>(res);
}

async function buildHeaders(auth = true): Promise<Record<string, string>> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (auth) {
    const nextAuthSession = await getServerSession(authOptions);
    if (!nextAuthSession) throw new Error("No NextAuth session");

    if (!nextAuthSession?.sessionId) throw new Error("No session ID in NextAuth");

    const redisSession = await getRedisSession(nextAuthSession.sessionId)
    if (!redisSession) throw new Error("No Redis Session");

    headers["Authorization"] = `Bearer ${redisSession.accessToken}`;
  }

  return headers;
}

async function handleResponse<T extends BaseResponseDto>(res: Response): Promise<T> {
    console.log(res)

  const status = res.status;
  const contentType = res.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    const body = { status, message: `Expected JSON response but got ${contentType}` } as T;
    throw new Error(body.message);
  }

  const body: T = await res.json();

  body.status = status;

  if (!res.ok) {
    throw new Error(body.message || `Request failed with status ${status}`);
  }

  return body;
}

