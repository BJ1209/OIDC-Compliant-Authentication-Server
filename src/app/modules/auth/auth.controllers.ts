import type { Request, Response } from 'express';
import path from 'node:path';
import * as AuthServices from './auth.services.js';
import APIResponse from '../../common/utils/api-response.js';
import { internalClients } from '../../default/internal-clients.js';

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
  const clientId = req?.query?.clientId ?? "";
  const isInternalClient = internalClients.find(c => c.clientId == clientId);

  if (isInternalClient) {
    const token = await AuthServices.signInToInternalClient(req.body);

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      maxAge: 10 * 60 * 1000,
    });

    APIResponse.ok(res, "Sign-in successful", { token });
  } else {
    const { redirect_uri, code } = await AuthServices.signIn(clientId, req.body);
    APIResponse.redirect(res, "Redirecting with sign in code", `${redirect_uri}?code=${code}`);
  }
};

export const userInfo = (req: Request, res: Response) => {
  const authToken = req.cookies?.token || req?.headers?.authorization?.split("Bearer ")?.[1];

  const jwtClaims = AuthServices.userInfo(authToken);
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

export const generateTokens = async (req: Request, res: Response) => {
  const data = await AuthServices.generateTokens(req.body);
  APIResponse.ok(res, "Tokens generated successfully", data);
};

export const refreshTokens = async (req: Request, res: Response) => {
  const data = await AuthServices.refreshTokens(req.body);
  APIResponse.ok(res, "Tokens refreshed successfully", data);
};

export const endSession = async (req: Request, res: Response) => {
  await AuthServices.endSession(req.body);
  APIResponse.ok(res, "Session Ended Successfully");
};

export const revokeRefreshToken = async (req: Request, res: Response) => {
  await AuthServices.revokeRefreshToken(req.body);
  APIResponse.ok(res, "Refresh Token Revoked Successfully");
};

