import express from 'express';
import errorHandler from './common/middleware/error.middleware.js';

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use((req, _, next) => {
    console.log(req.method, req.host, req.url);
    next();
  });

  app.use(errorHandler);
  return app;
}