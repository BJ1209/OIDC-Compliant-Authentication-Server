import type { ROLE } from "../index.ts";

export { };

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: ROLE;
      };
    }
  }
}