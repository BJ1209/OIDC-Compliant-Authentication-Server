import type { Request, Response } from 'express';
import { env } from '../../../env.js';
import jose from 'node-jose';
import { PUBLIC_KEY } from '../../common/utils/cert.js';

export const openIdConfig = (_: Request, res: Response) => {
  const ISSUER = `http://localhost:${env.PORT}`;

  return res.json({
    issuer: ISSUER,
    authorization_endpoint: `${ISSUER}/o/authenticate`,
    userinfo_endpoint: `${ISSUER}/o/userinfo`,
    jwks_uri: `${ISSUER}/.well-known/jwks.json`,
    token_endpoint: `${ISSUER}/o/token`,
    end_session_endpoint: `${ISSUER}/o/end-session`, // logout from all clients
    revocation_endpoint: `${ISSUER}/o/revoke`, // logout just from the client
  });
};

export const publicKeys = async (_: Request, res: Response) => {
  const key = await jose.JWK.asKey(PUBLIC_KEY, "pem");

  return res.json({
    keys: [key.toJSON()]
  });
};