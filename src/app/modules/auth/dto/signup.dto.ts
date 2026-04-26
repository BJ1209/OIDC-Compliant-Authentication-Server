import { DEFAULT_DATA } from "../../../common/db/schema/users.js";
import BaseDTO from "../../../common/dto/base.dto.js";
import { z } from 'zod';

const { firstNameMaxLength, emailLength, firstNameMinLength, passwordMinLength, lastNameMaxLength } = DEFAULT_DATA;

class SignUpDTO extends BaseDTO {
  static schema = z.object({
    firstName: z
      .string({ error: `First Name must be between ${firstNameMinLength} and ${firstNameMaxLength} characters` })
      .trim()
      .min(firstNameMinLength)
      .max(firstNameMaxLength),
    lastName: z.string().trim().max(lastNameMaxLength).nullable().optional(),
    email: z.email({ error: "Invalid email" }).max(emailLength).toLowerCase(),
    password: z.string({ error: `Password must contain minimum ${passwordMinLength} characters` })
      .min(passwordMinLength),
    confirmPassword: z
      .string()
      .min(passwordMinLength, { message: "Confirm password is required" }),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],  // Error shows on confirmPassword field
  });
}

export type TSignUpPayload = z.infer<typeof SignUpDTO.schema>;

export default SignUpDTO;