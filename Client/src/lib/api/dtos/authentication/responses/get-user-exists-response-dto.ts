import { BaseResponseDto } from "../../base-response-dto";

export interface GetUserExistsResponseDto extends BaseResponseDto {
  exists: boolean;
}