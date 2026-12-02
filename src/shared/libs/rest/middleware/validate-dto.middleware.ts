import { NextFunction, Request, Response } from 'express';
import { ClassConstructor, plainToInstance } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { StatusCodes } from 'http-status-codes';
import { Middleware } from './middleware.interface.js';
import { HttpError } from '../errors/index.js';

export class ValidateDtoMiddleware<T extends object> implements Middleware {
  constructor(private readonly dto: ClassConstructor<T>) { }

  public async execute(req: Request, _res: Response, next: NextFunction): Promise<void> {
    const dtoInstance = plainToInstance(this.dto, req.body);
    const errors = await validate(dtoInstance, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    if (errors.length > 0) {
      const messages = errors
        .map(
          (error: ValidationError) => Object.values(
            error.constraints ?? {}
          )
        )
        .flat()
        .join('; ');

      throw new HttpError(
        StatusCodes.BAD_REQUEST,
        messages || 'Validation error',
        'ValidateDtoMiddleware'
      );
    }

    req.body = dtoInstance;

    next();
  }
}
