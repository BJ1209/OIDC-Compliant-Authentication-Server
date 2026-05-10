import { eq, and } from "drizzle-orm";
import { db } from "../../common/db/index.js";
import { usersTable } from "../../common/db/schema/users.js";
import type { TSignInPayload } from "./dto/signIn.dto.js";
import type { TSignUpPayload } from "./dto/signup.dto.js";
import APIError from "../../common/utils/api-error.js";
import { generateAccessToken, generateRefreshToken, generateShortCodeForSignin, hashPassword, hashUsingGivenSalt, signToken, verifyAndDecodeAccessToken, verifyAndDecodeToken, type JWTClaims } from "../../common/utils/jwt.js";
import { env } from "../../../env.js";
import { generateVerificationCode } from "../../common/utils/common.js";
import { verificationCodeEmailTemplate } from "../../common/mailer/template.js";
import { sendMail } from "../../common/mailer/mailer.js";
import type { TVerifyEmailPayload } from "./dto/verifyEmail.dto.js";
import type { TResendVerificationEmailPayload } from "./dto/resendVerificationEmail.dto.js";
import { clientsTable } from "../../common/db/schema/clients.js";
import type { TTokenGenerationPayload } from "./dto/tokenGeneration.dto.js";
import { signInCodesTable } from "../../common/db/schema/signInCodes.js";
import { refreshTokensTable } from "../../common/db/schema/refreshTokens.js";
import type { TEndSessionPayload } from "./dto/endSession.dto.js";
import type { TRevokeRefreshTokenPayload } from "./dto/revokeRefreshToken.dto.js";
import type { TRefreshTokensPayload } from "./dto/refreshTokens.dto.js";

const getJWTClaims = (user) => {
  const issuer = `http://localhost:${env.PORT}`;
  const now = Math.floor(Date.now() / 1000);

  const claims: JWTClaims = {
    iss: issuer,
    sub: user.id,
    email: user.email,
    email_verified: String(user.isVerified),
    exp: now + (10 * 60),
    given_name: user.firstName ?? "",
    family_name: user.lastName ?? undefined,
    name: [user.firstName, user.lastName].filter(Boolean).join(" "),
    picture: undefined
  };

  return claims;
};

const sendVerificationEmail = async (firstName, email) => {
  const EXIPIRY_MINS = 5;

  const verificationCode = generateVerificationCode(8);
  const verificationCodeExpires = new Date(new Date().getTime() + EXIPIRY_MINS * 60 * 1000);

  try {
    const { html, subject, text } = verificationCodeEmailTemplate({
      firstName,
      expiryMinutes: EXIPIRY_MINS,
      code: verificationCode,
      email
    });

    await sendMail({
      to: email,
      subject,
      html,
      text
    });
  } catch (error) {
    console.log(error);
  }

  return { verificationCode, verificationCodeExpires };
};

export const signUp = async (data: TSignUpPayload) => {
  const { firstName, lastName, email, password } = data;

  const [userExists] = await db.select().from(usersTable).where(eq(usersTable.email, email));

  if (userExists) throw APIError.conflict("Email already exists");

  const { salt, hashedPassword } = hashPassword(password);

  const { verificationCode, verificationCodeExpires } = await sendVerificationEmail(firstName, email);

  const [user] = await db.insert(usersTable).values({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    salt,
    emailVerificationCode: verificationCode,
    emailVerificationCodeExpires: verificationCodeExpires,
  }).returning({ id: usersTable.id });

  return user?.id;
};

export const signInToInternalClient = async (data: TSignInPayload) => {
  const { email, password } = data;

  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email));
  if (!user) throw APIError.notfound(`User with ${email} does not exist`);

  const hashedPassword = hashUsingGivenSalt(password, user.salt!);

  if (user.password !== hashedPassword) throw APIError.badRequest("Invalid Email or Password");

  const claims = getJWTClaims(user);

  const token = signToken(claims);

  return token;
};

export const signIn = async (clientId: any, data: TSignInPayload) => {
  const { email, password } = data;
  if (!clientId) throw APIError.badRequest("No clientId found");

  const [client] = await db.select().from(clientsTable).where(eq(clientsTable.clientId, clientId));
  if (!client) throw APIError.badRequest(`No client found for ${clientId}`);

  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email));
  if (!user) throw APIError.notfound(`User with ${email} does not exist`);

  const hashedPassword = hashUsingGivenSalt(password, user.salt!);

  if (user.password !== hashedPassword) throw APIError.badRequest("Invalid Email or Password");

  const code = generateShortCodeForSignin();
  const codeExpires = new Date(new Date().getTime() + 5 * 60 * 1000);

  await db.insert(signInCodesTable).values({
    code,
    expiresAt: codeExpires,
    userId: user.id,
    clientId: client.id,
  });

  return {
    redirect_uri: client.redirectUri,
    code
  };
};

export const userInfo = (authToken: string) => {
  if (!authToken) throw APIError.unauthorized("Missing or invalid Authorization token");
  const token = authToken;

  const decoded = verifyAndDecodeToken(token) as JWTClaims;

  return decoded;
};

export const verifyEmail = async (data: TVerifyEmailPayload) => {
  const { email, verificationCode } = data;

  const [userExist] = await db.select().from(usersTable).where(eq(usersTable.email, email));

  if (!userExist) throw APIError.badRequest(`Couldn't find user with ${email}`);

  if (userExist.emailVerificationCode !== verificationCode) throw APIError.unauthorized("Invalid verification code");
  if (new Date().getTime() > new Date(userExist.emailVerificationCodeExpires).getTime()) throw APIError.unauthorized("Verification code expired");

  await db.update(usersTable).set({
    emailVerificationCode: "",
    emailVerificationCodeExpires: null,
    isVerified: true
  });
};

export const resendVerificationEmail = async (data: TResendVerificationEmailPayload) => {
  const { email } = data;

  const [userExist] = await db.select().from(usersTable).where(eq(usersTable.email, email));

  if (!userExist) throw APIError.badRequest(`Couldn't find user with ${email}`);

  const { verificationCode, verificationCodeExpires } = await sendVerificationEmail(userExist.firstName, userExist.email);

  await db.update(usersTable).set({
    emailVerificationCode: verificationCode,
    emailVerificationCodeExpires: verificationCodeExpires,
  });
};

export const generateTokens = async (data: TTokenGenerationPayload) => {
  const { code, clientId, clientSecret } = data;

  // check for code
  const [codeItem] = await db.select().from(signInCodesTable).where(eq(signInCodesTable.code, code));
  if (!codeItem)
    throw APIError.unauthorized("Invalid autherization code");

  // code expiry
  if (new Date(codeItem.expiresAt).getTime() < new Date().getTime()) {
    await db.delete(signInCodesTable).where(eq(signInCodesTable.code, code));
    throw APIError.unauthorized("Autherization code expired");
  }

  // check code for correct client
  if (codeItem.clientId !== clientId)
    throw APIError.unauthorized("Invalid Client");

  // client exist
  const [client] = await db.select().from(clientsTable).where(eq(clientsTable.clientId, clientId));
  if (!client) throw APIError.unauthorized("Invalid Client");

  // check client secret
  const hashedClientSecret = hashUsingGivenSalt(clientSecret, client.clientSalt);
  if (hashedClientSecret !== client.clientSecret)
    throw APIError.unauthorized("Invalid Client");

  await db.delete(signInCodesTable).where(eq(signInCodesTable.code, code));

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, codeItem.userId));

  const claims = getJWTClaims(user);

  const accessToken = generateAccessToken(claims);
  const refreshToken = generateRefreshToken({ id: user.id });

  await db.insert(refreshTokensTable).values({
    clientId,
    userId: user.id,
    token: refreshToken,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });

  return {
    accessToken,
    refreshToken
  };
};

export const refreshTokens = async (data: TRefreshTokensPayload) => {
  const { refreshToken, clientId, clientSecret } = data;

  // check for code
  const [tokenItem] = await db.select().from(refreshTokensTable).where(eq(refreshTokensTable.token, refreshToken));
  if (!tokenItem)
    throw APIError.unauthorized("Invalid refresh code");

  // code expiry
  if (new Date(tokenItem.expiresAt).getTime() < new Date().getTime()) {
    await db.delete(refreshTokensTable).where(eq(refreshTokensTable.token, refreshToken));
    throw APIError.unauthorized("Refresh Token expired");
  }

  // check code for correct client
  if (tokenItem.clientId !== clientId)
    throw APIError.unauthorized("Invalid Client");

  // client exist
  const [client] = await db.select().from(clientsTable).where(eq(clientsTable.clientId, clientId));
  if (!client) throw APIError.unauthorized("Invalid Client");

  // check client secret
  const hashedClientSecret = hashUsingGivenSalt(clientSecret, client.clientSalt);
  if (hashedClientSecret !== client.clientSecret)
    throw APIError.unauthorized("Invalid Client");

  await db.delete(refreshTokensTable).where(eq(refreshTokensTable.token, refreshToken));

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, tokenItem.userId));

  const claims = getJWTClaims(user);

  const accessToken = generateAccessToken(claims);
  const newRefreshToken = generateRefreshToken({ id: user.id });

  await db.insert(refreshTokensTable).values({
    clientId,
    userId: user.id,
    token: newRefreshToken,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });

  return {
    accessToken,
    refreshToken: newRefreshToken
  };
};

export const endSession = async (data: TEndSessionPayload) => {
  const { token } = data;

  const decoded = verifyAndDecodeAccessToken(token) as JWTClaims;

  await db.delete(refreshTokensTable).where(eq(refreshTokensTable.userId, decoded.sub));
};

export const revokeRefreshToken = async (data: TRevokeRefreshTokenPayload) => {
  const { token, clientId, clientSecret } = data;

  const decoded = verifyAndDecodeAccessToken(token) as JWTClaims;

  // client exist
  const [client] = await db.select().from(clientsTable).where(eq(clientsTable.clientId, clientId));
  if (!client) throw APIError.unauthorized("Invalid Client");

  // check client secret
  const hashedClientSecret = hashUsingGivenSalt(clientSecret, client.clientSalt);
  if (hashedClientSecret !== client.clientSecret)
    throw APIError.unauthorized("Invalid Client");

  await db.delete(refreshTokensTable).where(
    and(
      eq(refreshTokensTable.userId, decoded.sub),
      eq(refreshTokensTable.clientId, clientId)
    ));
};