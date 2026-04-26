import BaseDTO from "../../../common/dto/base.dto.js";
import { z } from 'zod';

class SignInDTO extends BaseDTO {
  static schema = z.object({
    email: z.email({ error: "Invalid email" }).toLowerCase(),
    password: z.string()
  });
}

export type TSignInPayload = z.infer<typeof SignInDTO.schema>;

export default SignInDTO;