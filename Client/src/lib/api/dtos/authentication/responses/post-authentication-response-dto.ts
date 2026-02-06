import { BaseResponseDto } from "../../base-response-dto";

export interface PostAuthenticationResponseDto extends BaseResponseDto {
  userId: string;
  sessionId: string;
  accessToken: string;
  accessExpiresAt: number;
  refreshExpiresAt: number;
}