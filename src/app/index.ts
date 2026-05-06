import express from 'express';

import errorHandler from './common/middleware/error.middleware.js';
import APIResponse from './common/utils/api-response.js';

import OIDCRouter from './modules/oidc/oidc.routes.js';
import AuthRouter from './modules/auth/auth.routes.js';
import ClientRouter from './modules/clients/clients.routes.js';
import cookieParser from 'cookie-parser';

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  app.use((req, _, next) => {
    console.log(req.method, req.host, req.url);
    next();
  });

  app.get("/health", (_, res) => {
    APIResponse.ok(res, "Server is healthy", { healthy: true });
  });

  app.use(OIDCRouter);
  app.use("/o", AuthRouter);
  app.use("/c", ClientRouter);

  app.use(errorHandler);
  return app;
}