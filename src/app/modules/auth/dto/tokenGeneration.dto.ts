import { z } from "zod";
import BaseDTO from "../../../common/dto/base.dto.js";

class TokenGenerationDTO extends BaseDTO {
  static schema = z.object({
    code: z.string(),
    clientId: z.string(),
    clientSecret: z.string(),
  });
}

export type TTokenGenerationPayload = z.infer<typeof TokenGenerationDTO.schema>;

export default TokenGenerationDTO;