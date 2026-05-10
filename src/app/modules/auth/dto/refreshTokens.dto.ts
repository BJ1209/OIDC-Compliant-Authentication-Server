import BaseDTO from "../../../common/dto/base.dto.js";
import { z } from 'zod';

class RefreshTokensDTO extends BaseDTO {
  static schema = z.object({
    refreshToken: z.string(),
    clientId: z.string(),
    clientSecret: z.string(),
  });
}

export type TRefreshTokensPayload = z.infer<typeof RefreshTokensDTO.schema>;

export default RefreshTokensDTO;