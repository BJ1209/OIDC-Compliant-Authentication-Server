import type { Request, Response } from 'express';
import { env } from '../../../env.js';
import jose from 'node-jose';
import { PUBLIC_KEY } from '../../common/utils/cert.js';

export const openIdConfig = (_: Request, res: Response) => {
  const ISSUER = `http://localhost:${env.PORT}`;

  return res.json({
    issuer: ISSUER,
    authorization_endpoint: `${ISSUER}/o/authenticate`,
    token_endpoint: `${ISSUER}/o/token`,
    userinfo_endpoint: `${ISSUER}/o/userinfo`,
    jwks_uri: `${ISSUER}/.well-known/jwks.json`
  });
};

export const publicKeys = async (_: Request, res: Response) => {
  const key = await jose.JWK.asKey(PUBLIC_KEY, "pem");

  return res.json({
    keys: [key.toJSON()]
  });
};