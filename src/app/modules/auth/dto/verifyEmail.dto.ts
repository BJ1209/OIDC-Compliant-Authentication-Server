import { z } from "zod";
import BaseDTO from "../../../common/dto/base.dto.js";

class VerifyEmailDTO extends BaseDTO {
  static schema = z.object({
    email: z.email(),
    verificationCode: z.string()
  });
}

export type TVerifyEmailPayload = z.infer<typeof VerifyEmailDTO.schema>;

export default VerifyEmailDTO;