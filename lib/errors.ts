import type { Json } from './types';

export type ErrorParams = {
  error?: Error,
  info?: Json,
  message?: string
};

export default class StoreBuilderError extends Error {
  // info?: Json;
  // cause?: Error;

  constructor(params: ErrorParams) {
    super(
      params.message ?? 'Something unexpected happened.',
      { ...(params.info ?? {}), cause: params.error }
    );

    this.name = this.constructor.name;
    // this.message = params.message ?? 'Something unexpected happened.';
    // this.info = params.info;

    // if (params.error) this.cause = params.error;
  }
}

export class NotImplemented extends StoreBuilderError {
  constructor(methodName: string) {
    super({
      message: `The method "${methodName}" is not implemented.`,
      info: { methodName }
    });
  }
}
