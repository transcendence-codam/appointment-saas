import { HttpStatus, type ValidationError } from '@nestjs/common';
import { ErrorCode } from '@appointment-saas/shared';
import { ApiException } from './api-exception.js';

type ValidationIssue = { path: string; message: string };

function flatten(errors: ValidationError[], parent = ''): ValidationIssue[] {
  return errors.flatMap((error) => {
    const path = parent ? `${parent}.${error.property}` : error.property;
    const own = Object.values(error.constraints ?? {}).map((message) => ({ path, message }));

    return [...own, ...flatten(error.children ?? [], path)];
  });
}

// used by ValidationPipe so failed DTO validation return shared ApiError type
export function validationExceptionFactory(errors: ValidationError[]): ApiException {
  return new ApiException(
    HttpStatus.BAD_REQUEST,
    ErrorCode.VALIDATION_FAILED,
    undefined,
    flatten(errors),
  );
}
