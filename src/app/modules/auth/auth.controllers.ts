import type { Request, Response } from 'express';
import path from 'node:path';
import * as AuthServices from './auth.services.js';
import APIResponse from '../../common/utils/api-response.js';

export const showAuthenticatePage = (_: Request, res: Response) => {
  return res.sendFile(path.resolve("public", "authenticate.html"));
};

export const showSignUpPage = (_: Request, res: Response) => {
  return res.sendFile(path.resolve("public", "signup.html"));
};

export const signUp = async (req: Request, res: Response) => {
  await AuthServices.signUp(req.body);
  APIResponse.created(res, "User created");
};

export const signIn = async (req: Request, res: Response) => {
  const token = await AuthServices.signIn(req.body);
  APIResponse.ok(res, "Sign-in successful", { token });
};

export const userInfo = (req: Request, res: Response) => {
  const jwtClaims = AuthServices.userInfo(req?.headers?.authorization!);
  APIResponse.ok(res, "user info fetched", jwtClaims);
};

export const verifyEmail = async (req: Request, res: Response) => {
  await AuthServices.verifyEmail(req.body);
  APIResponse.ok(res, "Email verification successful");
};

export const resendVerificationEmail = async (req: Request, res: Response) => {
  await AuthServices.resendVerificationEmail(req.body);
  APIResponse.ok(res, "verification email sent");
};