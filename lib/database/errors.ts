import StoreBuilderError from '@/errors';
import type { ErrorParams } from '@/errors';

export class DatabaseError extends StoreBuilderError {
  constructor(params: ErrorParams = {}) {
    super({
      message: 'A database error occurred.',
      ...params,
    });
  }
}
