import type { Request, Response, NextFunction } from "express";
import APIError from "../../common/utils/api-error.js";
import jwt from "jsonwebtoken";
import { PUBLIC_KEY } from "../../common/utils/cert.js";
import type { JWTClaims } from "../../common/utils/jwt.js";
import { db } from "../../common/db/index.js";
import { usersTable } from "../../common/db/schema/users.js";
import { eq } from "drizzle-orm";
import type { ROLE } from "../../types/index.js";

export const authenticate = async (req: Request, _: Response, next: NextFunction) => {
  const token = req.cookies.token || req?.headers?.authorization?.split("Bearer ")[1];

  if (!token) throw APIError.unauthorized("Not Authenticated");

  try {
    const decoded = jwt.verify(token!, PUBLIC_KEY) as JWTClaims;
    if (!decoded) throw APIError.unauthorized("Invalid token");

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, decoded.sub));
    if (!user) throw APIError.unauthorized("Invalid user");

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role
    };

    next();
  } catch (error) {
    throw APIError.unauthorized("Invalid token");
  }
};

export const authorize = (roles: ROLE[]) => {
  return (req: Request, _: Response, next: NextFunction) => {

    if (!req.user || !roles.includes(req.user.role)) {
      throw APIError.forbidden(
        "You do not have permission to perform this action",
      );
    }

    next();
  };
}; 