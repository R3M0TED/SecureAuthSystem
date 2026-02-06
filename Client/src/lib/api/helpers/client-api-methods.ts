import { BaseResponseDto } from "@/lib/api/dtos/base-response-dto";

export async function clientApiGet<T extends BaseResponseDto>(
  endpoint: string
): Promise<T> {
  const res = await fetch(endpoint, { method: "GET" });
  return handleClientResponse<T>(res);
}

export async function clientApiPost<T extends BaseResponseDto, U>(
  endpoint: string,
  body: U
): Promise<T> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handleClientResponse<T>(res);
}

export async function clientApiDelete<T extends BaseResponseDto>(
  endpoint: string
): Promise<T> {
  const res = await fetch(endpoint, { method: "DELETE" });
  return handleClientResponse<T>(res);
}

export async function clientApiPatch<T extends BaseResponseDto, U = undefined>(
  endpoint: string,
  body?: U
): Promise<T> {
  const fetchOptions: RequestInit = {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
  };

  if (body !== undefined) {
    fetchOptions.body = JSON.stringify(body);
  }

  const res = await fetch(endpoint, fetchOptions);
  return handleClientResponse<T>(res)
}
async function handleClientResponse<T extends BaseResponseDto>(
  res: Response
): Promise<T> {
  try {
    const contentType = res.headers.get("content-type");
    const status = res.status;

    let body: T = {} as T;

    // Only try parsing JSON if there is a body and it's JSON
    if (contentType?.includes("application/json")) {
      try {
        body = await res.json();
      } catch {
        // If parsing fails, leave body as empty object
        body = {} as T;
      }
    }

    body.status = status;

    if (!res.ok) {
      return {
        message: body.message ?? "Something went wrong. Please try again later.",
        status,
      } as T;
    }

    return body;
  } catch {
    return {
      message: "Something went wrong. Please try again later.",
      status: 500,
    } as T;
  }
}
