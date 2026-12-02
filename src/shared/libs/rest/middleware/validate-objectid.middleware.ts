import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Middleware } from './middleware.interface.js';
import { HttpError } from '../errors/index.js';

const OBJECT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

export class ValidateObjectIdMiddleware implements Middleware {
  constructor(private readonly param: string) { }

  public execute(req: Request, _res: Response, next: NextFunction): void {
    const value = req.params[this.param];

    if (typeof value === 'string' && OBJECT_ID_PATTERN.test(value)) {
      next();
      return;
    }

    throw new HttpError(
      StatusCodes.BAD_REQUEST,
      `${value} is invalid ObjectID`,
      'ValidateObjectIdMiddleware'
    );
  }
}
