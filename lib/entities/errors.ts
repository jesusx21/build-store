import StoreBuilderError from '../errors';

export class EntityError extends StoreBuilderError {}

export class ReadOnlyField extends EntityError {
  constructor(fieldName: string) {
    super({
      message: `The field "${fieldName}" is read-only and cannot be modified.`,
      info: { fieldName }
    });
  }
}
