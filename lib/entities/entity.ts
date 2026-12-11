import { isNil } from '../utils';
import { ReadOnlyField } from './errors';

export class Entity<Id, DateTime = Date> {
  private __id?: Id;
  private __createdAt?: DateTime;
  private __updatedAt?: DateTime;

  constructor(id?: Id, createdAt?: DateTime, updatedAt?: DateTime) {
    this.__id = id;
    this.__createdAt = createdAt;
    this.__updatedAt = updatedAt;
  }

  get id(): Id | undefined {
    return this.__id;
  }

  get createdAt(): DateTime | undefined {
    return this.__createdAt;
  }

  get updatedAt(): DateTime | undefined {
    return this.__updatedAt;
  }

  set id(value: Id | undefined) {
    if (!isNil(this.__id)) {
      throw new ReadOnlyField('id');
    }

    this.__id = value;
  }

  set createdAt(value: DateTime | undefined) {
    if (!isNil(this.__createdAt)) {
      throw new ReadOnlyField('createdAt');
    }

    this.__createdAt = value;
  }

  set updatedAt(value: DateTime | undefined) {
    if (!isNil(this.__updatedAt)) {
      throw new ReadOnlyField('updatedAt');
    }

    this.__updatedAt = value;
  }
}
