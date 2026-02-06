import { BaseResponseDto } from "../../base-response-dto";

export interface PostRefreshTokenResponseDto extends BaseResponseDto {
  userId: string;
  sessionId: string;
  accessToken: string;
  accessExpiresAt: number;
  refreshExpiresAt: number;
}