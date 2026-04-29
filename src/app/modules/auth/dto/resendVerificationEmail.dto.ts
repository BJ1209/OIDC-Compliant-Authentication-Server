import { z } from "zod";
import BaseDTO from "../../../common/dto/base.dto.js";

class ResendVerificationEmailDTO extends BaseDTO {
  static schema = z.object({
    email: z.email(),
  });
}

export type TResendVerificationEmailPayload = z.infer<typeof ResendVerificationEmailDTO.schema>;

export default ResendVerificationEmailDTO;