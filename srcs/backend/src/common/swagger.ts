import type { SchemaObject } from '@nestjs/swagger';
import { ErrorCode } from '@appointment-saas/shared';

export function apiErrorSchema(...codes: ErrorCode[]): SchemaObject {
  return {
    type: 'object',
    required: ['code', 'message'],
    properties: {
      code: codes.length ? { type: 'string', enum: codes } : { type: 'string' },
      message: { type: 'string' },
      details: {},
    },
  };
}
