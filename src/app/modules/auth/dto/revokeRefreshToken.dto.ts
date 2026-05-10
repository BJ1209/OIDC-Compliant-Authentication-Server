import { z } from "zod";
import BaseDTO from "../../../common/dto/base.dto.js";

class RevokeRefreshTokenDTO extends BaseDTO {
  static schema = z.object({
    token: z.string(),
    clientId: z.string(),
    clientSecret: z.string(),
  });
}

export type TRevokeRefreshTokenPayload = z.infer<typeof RevokeRefreshTokenDTO.schema>;

export default RevokeRefreshTokenDTO;