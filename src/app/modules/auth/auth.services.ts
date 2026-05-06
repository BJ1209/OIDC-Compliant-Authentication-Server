import { eq } from "drizzle-orm";
import { db } from "../../common/db/index.js";
import { usersTable } from "../../common/db/schema/users.js";
import type { TSignInPayload } from "./dto/signIn.dto.js";
import type { TSignUpPayload } from "./dto/signup.dto.js";
import APIError from "../../common/utils/api-error.js";
import { generateShortCodeForSignin, hashPassword, hashUsingGivenSalt, signToken, verifyAndDecodeToken, type JWTClaims } from "../../common/utils/jwt.js";
import { env } from "../../../env.js";
import { generateVerificationCode } from "../../common/utils/common.js";
import { verificationCodeEmailTemplate } from "../../common/mailer/template.js";
import { sendMail } from "../../common/mailer/mailer.js";
import type { TVerifyEmailPayload } from "./dto/verifyEmail.dto.js";
import type { TResendVerificationEmailPayload } from "./dto/resendVerificationEmail.dto.js";
import { internalClients } from "../../default/internal-clients.js";
import { clientsTable } from "../../common/db/schema/clients.js";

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

  const issuer = `http://localhost:${env.PORT}`;
  const now = Math.floor(Date.now() / 1000);

  const claims: JWTClaims = {
    iss: issuer,
    sub: user.id,
    email,
    email_verified: String(user.isVerified),
    exp: now + (10 * 60),
    given_name: user.firstName ?? "",
    family_name: user.lastName ?? undefined,
    name: [user.firstName, user.lastName].filter(Boolean).join(" "),
    picture: undefined
  };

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

  const signInShortCode = generateShortCodeForSignin();
  const signInShortCodeExpires = new Date(new Date().getTime() + 10 * 60 * 1000);

  await db.update(usersTable).set({
    signInShortCode,
    signInShortCodeExpires
  });

  return {
    redirect_uri: client.redirectUri,
    signInShortCode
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