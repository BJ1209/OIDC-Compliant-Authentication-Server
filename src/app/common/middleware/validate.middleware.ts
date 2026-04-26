import type { Request, Response, NextFunction } from 'express';
import type BaseDTO from '../dto/base.dto.js';
import { z } from 'zod';
import APIError from '../utils/api-error.js';

type DtoClass<T extends typeof BaseDTO> = T & {
  schema: z.ZodType;
};

export const validate = <T extends typeof BaseDTO>(DTOClass: DtoClass<T>) => {
  return (req: Request, _: Response, next: NextFunction) => {
    const { error, data } = DTOClass.validate(req.body);
    if (error) {
      throw APIError.badRequest(JSON.stringify(error) ?? "validation failed");
    }

    req.body = data;
    next();
  };
};