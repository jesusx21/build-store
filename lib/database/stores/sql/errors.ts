import { DatabaseError } from '../../errors';

export class SQLDatabaseError extends DatabaseError {
  constructor(error: Error) {
    super({
      error,
      message: 'A SQL database error occurred.'
    });
  }
}
