import { GetUserExistsResponseDto } from "@/lib/api/dtos/authentication/responses/get-user-exists-response-dto";
import { serverApiGet } from "@/lib/api/helpers/server-api-methods";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email");

  if (!email) {
    return NextResponse.json(
      { message: "email is required" },
      { status: 400 }
    );
  }

  const response = await serverApiGet<GetUserExistsResponseDto>(
    "/auth/exists/email?email=" + encodeURIComponent(email),
    { auth: false, service: "authentication" }
  );

  return NextResponse.json(response);
}
