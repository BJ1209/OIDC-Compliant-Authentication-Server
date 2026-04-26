import { createHash, createHmac, randomBytes } from "node:crypto";
import jwt from 'jsonwebtoken';
import { env } from "../../../env.js";

type UserTokenPayload = {
  id: string;
};

export type JWTClaims = {
  iss: string,
  sub: string,
  email: string,
  email_verified: string,
  exp: number,
  given_name: string,
  family_name: string | undefined,
  name: string,
  picture: string | undefined;
};

export const hashToken = (token) => createHash("sha256").update(token).digest("hex");

export const generateToken = () => {
  const rawToken = randomBytes(32).toString('hex');
  const hashedToken = hashToken(rawToken);

  return { rawToken, hashedToken };
};

export const hashPassword = (password) => {
  const salt = randomBytes(32).toString("hex");
  const hashedPassword = createHmac("sha256", salt).update(password).digest('hex');

  return { salt, hashedPassword };
};

export const hashPasswordUsingGivenSalt = (salt: string, password: string) => {
  return createHmac("sha256", salt).update(password).digest('hex');
};

// export const generateAccessToken = (payload: UserTokenPayload) => {
//   return jwt.sign(payload, env.JWT_ACCESS_TOKEN_SECRET, {
//     expiresIn: env.JWT_ACCESS_TOKEN_EXPIRES_IN || "15m",
//   });
// };

// export const verifyAccessToken = (token): UserTokenPayload => {
//   return jwt.verify(token, env.JWT_ACCESS_TOKEN_SECRET) as UserTokenPayload;
// };

// export const generateRefreshToken = (payload: UserTokenPayload) => {
//   return jwt.sign(payload, env.JWT_REFRESH_TOKEN_SECRET, {
//     expiresIn: env.JWT_REFRESH_TOKEN_EXPIRES_IN || "7d",
//   });
// };

// export const verifyRefreshToken = (token): UserTokenPayload => {
//   return jwt.verify(token, env.JWT_REFRESH_TOKEN_SECRET) as UserTokenPayload;
// };
