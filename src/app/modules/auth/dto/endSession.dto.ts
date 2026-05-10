import { z } from "zod";
import BaseDTO from "../../../common/dto/base.dto.js";

class EndSessionDTO extends BaseDTO {
  static schema = z.object({
    token: z.string(),
  });
}

export type TEndSessionPayload = z.infer<typeof EndSessionDTO.schema>;

export default EndSessionDTO;