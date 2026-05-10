import { createHash, createHmac, randomBytes, } from "node:crypto";
import jwt from 'jsonwebtoken';
import APIError from "./api-error.js";
import { PRIVATE_KEY, PUBLIC_KEY } from "./cert.js";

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

export const hashUsingGivenSalt = (item: string, salt: string,) => {
  return createHmac("sha256", salt).update(item).digest('hex');
};

export const signToken = (claims) => {
  try {
    const token = jwt.sign(claims, PRIVATE_KEY, { algorithm: "RS256" });
    return token;
  } catch (error) {
    throw APIError.internalServer("Internal server error");
  }
};

export const verifyAndDecodeToken = (token: string) => {
  try {
    const decoded = jwt.verify(token!, PUBLIC_KEY);
    if (!decoded) throw APIError.unauthorized("Invalid token");
    return decoded;
  } catch (error) {
    throw APIError.unauthorized("Invalid token");
  }
};


export const getClientId = () => randomBytes(16).toString("base64url");

export const getClientSecret = () => {
  const salt = randomBytes(32).toString("hex");
  const clientSecret = randomBytes(32).toString("base64url");
  return { salt, clientSecret };
};

export const generateShortCodeForSignin = () => randomBytes(8).toString('hex');

export const generateAccessToken = (claims) => {
  try {
    const token = jwt.sign(claims, PRIVATE_KEY, { algorithm: "RS256", expiresIn: '15m' });
    return token;
  } catch (error) {
    throw APIError.internalServer("Internal server error");
  }
};

export const verifyAndDecodeAccessToken = (token: string) => {
  try {
    const decoded = jwt.verify(token!, PUBLIC_KEY);
    if (!decoded) throw APIError.unauthorized("Invalid token");
    return decoded;
  } catch (error) {
    throw APIError.unauthorized("Invalid token");
  }
};

export const generateRefreshToken = (claims: { id: string; }) => {
  try {
    const token = jwt.sign(claims, PRIVATE_KEY, { algorithm: "RS256", expiresIn: '15m' });
    return token;
  } catch (error) {
    throw APIError.internalServer("Internal server error");
  }
};

export const verifyAndDecodeRefreshToken = (token: string) => {
  try {
    const decoded = jwt.verify(token!, PUBLIC_KEY);
    if (!decoded) throw APIError.unauthorized("Invalid token");
    return decoded;
  } catch (error) {
    throw APIError.unauthorized("Invalid token");
  }
};
