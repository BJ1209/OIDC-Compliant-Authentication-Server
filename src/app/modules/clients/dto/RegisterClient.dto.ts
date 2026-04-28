import BaseDTO from "../../../common/dto/base.dto.js";
import { z } from 'zod';

class RegisterClientDTO extends BaseDTO {
  static schema = z.object({
    displayName: z.string().max(100),
    description: z.string().optional(),
    homepageUrl: z.url(),
    redirectUri: z.url(),
  });
}

export type TRegisterClientPayload = z.infer<typeof RegisterClientDTO.schema>;

export default RegisterClientDTO;