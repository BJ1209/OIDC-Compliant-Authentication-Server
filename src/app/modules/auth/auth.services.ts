import { eq } from "drizzle-orm";
import { db } from "../../common/db/index.js";
import { usersTable } from "../../common/db/schema/users.js";
import type { TSignInPayload } from "./dto/signIn.dto.js";
import type { TSignUpPayload } from "./dto/signup.dto.js";
import APIError from "../../common/utils/api-error.js";
import { hashPassword, hashPasswordUsingGivenSalt, type JWTClaims } from "../../common/utils/jwt.js";
import { env } from "../../../env.js";
import jwt from 'jsonwebtoken';
import { PRIVATE_KEY, PUBLIC_KEY } from "../../common/utils/cert.js";


export const signUp = async (data: TSignUpPayload) => {
  const { firstName, lastName, email, password } = data;

  const [userExists] = await db.select().from(usersTable).where(eq(usersTable.email, email));

  if (userExists) throw APIError.conflict("Email already exists");

  const { salt, hashedPassword } = hashPassword(password);

  const [user] = await db.insert(usersTable).values({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    salt,
  }).returning({ id: usersTable.id });

  return user?.id;
};

export const signIn = async (data: TSignInPayload) => {
  const { email, password } = data;

  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email));
  if (!user) throw APIError.notfound(`User with ${email} does not exist`);

  const hashedPassword = hashPasswordUsingGivenSalt(user.salt!, password);

  if (user.password !== hashedPassword) throw APIError.badRequest("Invalid Email or Password");

  const issuer = `http://localhost:${env.PORT}`;
  const now = Math.floor(Date.now() / 1000);

  const claims: JWTClaims = {
    iss: issuer,
    sub: user.id,
    email,
    email_verified: String(user.isVerified),
    exp: now + (60),
    given_name: user.firstName ?? "",
    family_name: user.lastName ?? undefined,
    name: [user.firstName, user.lastName].filter(Boolean).join(" "),
    picture: undefined
  };

  try {
    const token = jwt.sign(claims, PRIVATE_KEY, { algorithm: "RS256" });
    return token;
  } catch (error) {
    throw APIError.internalServer("Internal server error");
  }
};

export const userInfo = (authHeader: string) => {
  if (!authHeader || !authHeader?.startsWith("Bearer ")) throw APIError.unauthorized("Missing or invalid Authorization header");
  const token = authHeader.split("Bearer ")[1];

  try {
    const decoded = jwt.verify(token!, PUBLIC_KEY);
    if (!decoded) throw APIError.unauthorized("Invalid token");
    return decoded;
  } catch (error) {
    throw APIError.unauthorized("Invalid token");
  }
};