import { clientApiGet, clientApiPost } from "@/lib/api/helpers/client-api-methods"
import { PostRegistrationRequestDto } from "@/lib/api/dtos/authentication/requests/post-registration-request-dto";
import { PostRegistrationResponseDto } from "@/lib/api/dtos/authentication/responses/post-registration-response-dto";
import { GetUserExistsResponseDto } from "../dtos/authentication/responses/get-user-exists-response-dto";

export async function registerUser(request: PostRegistrationRequestDto): Promise<PostRegistrationResponseDto> {
  return clientApiPost<PostRegistrationResponseDto, PostRegistrationRequestDto>("/api/auth/register", request);
}

export async function isUsernameTaken(username: string): Promise<GetUserExistsResponseDto> {
  return clientApiGet<GetUserExistsResponseDto>("/api/auth/exists/username?username=" + encodeURIComponent(username));
}
export async function isEmailTaken(email: string): Promise<GetUserExistsResponseDto> {
  return clientApiGet<GetUserExistsResponseDto>("/api/auth/exists/email?email=" + encodeURIComponent(email));
}