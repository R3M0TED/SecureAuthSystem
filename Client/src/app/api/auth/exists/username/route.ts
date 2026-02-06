import { GetUserExistsResponseDto } from "@/lib/api/dtos/authentication/responses/get-user-exists-response-dto";
import { serverApiGet } from "@/lib/api/helpers/server-api-methods";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get("username");

  if (!username) {
    return NextResponse.json(
      { message: "username is required" },
      { status: 400 }
    );
  }

  const response = await serverApiGet<GetUserExistsResponseDto>(
    "/auth/exists/username?username=" + encodeURIComponent(username),
    { auth: false, service: "authentication" }
  );

  return NextResponse.json(response);
}
