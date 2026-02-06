import { PostRegistrationRequestDto } from "@/lib/api/dtos/authentication/requests/post-registration-request-dto";
import { PostRegistrationResponseDto } from "@/lib/api/dtos/authentication/responses/post-registration-response-dto";
import { serverApiPost } from "@/lib/api/helpers/server-api-methods";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const body: PostRegistrationRequestDto = await req.json();
    const response: PostRegistrationResponseDto = await serverApiPost<PostRegistrationResponseDto, PostRegistrationRequestDto>(
        "/auth/register",
        body,
        { auth: false, service: "authentication" }
    );
    return NextResponse.json(response);
}
