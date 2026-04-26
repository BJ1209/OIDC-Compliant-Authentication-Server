import express from 'express';
import errorHandler from './common/middleware/error.middleware.js';
import path from 'node:path';
import APIResponse from './common/utils/api-response.js';

import OIDCRouter from './modules/oidc/oidc.router.js';
import AuthRouter from './modules/auth/auth.routes.js';

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  // app.use(express.static(path.resolve("public")));

  app.use((req, _, next) => {
    console.log(req.method, req.host, req.url);
    next();
  });

  app.get("/health", (req, res) => {
    APIResponse.ok(res, "Server is healthy", { healthy: true });
  });

  app.use(OIDCRouter);
  app.use("/o", AuthRouter);

  app.use(errorHandler);
  return app;
}