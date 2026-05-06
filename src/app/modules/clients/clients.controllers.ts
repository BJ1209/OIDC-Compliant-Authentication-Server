import type { Request, Response } from 'express';
import * as services from './clients.services.js';
import APIResponse from '../../common/utils/api-response.js';
import path from 'node:path';

export const showClientRegistrationPage = async (_: Request, res: Response) => {
  return res.sendFile(path.resolve("public", "register-client.html"));
};

export const registerClient = async (req: Request, res: Response) => {
  const data = await services.registerClient(req.user.id, req.body, req.file);
  APIResponse.created(res, "Client Created Successfully", data);
};

export const getClientInformation = async (req: Request, res: Response) => {
  const data = await services.getClientInformation(req.params?.clientId ?? "");
  APIResponse.ok(res, "Client Information", data);
};