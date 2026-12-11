import type { Knex } from 'knex';

import type { Class, Json, UUIDv4 } from '@/types';
import { Entity as BaseEntity } from '@/entities';
import type { EntitySchema } from '@/entities';
import { NotImplemented } from '@/errors';
import { isNil, omit } from '@/utils';

class SQLStoreBuilder<
  Entity extends BaseEntity<Id, DateTime>,
  Schema extends EntitySchema<Id, DateTime>,
  Id = UUIDv4,
  DateTime = Date
> {
  private __tableName: string;
  private __Entity?: Class<Entity>;

  constructor(
    protected connection: Knex,
    Entity?: Class<Entity>
  ) {
    this.__tableName = this.getTableName();
    this.__Entity = Entity;
  }

  buildCreate() {
    return async (entity: Entity): Promise<Entity> => {
      let result: Schema;

      try {
        const results = this.connection<Schema, Schema>(this.__tableName)
          .insert(this.serialize(entity));

        result = results[0];
      } catch (error) {
        throw error;
      }

      return this.deserialize(result);
    };
  }

  protected getNextId() {
    throw new NotImplemented('getNextId');
  }

  protected getTableName(): string {
    throw new NotImplemented('getTableName');
  }

  protected deserialize(data: Schema): Entity {
    if (isNil(this.__Entity)) return data as unknown as Entity;

    return new this.__Entity(data);
  }

  protected serialize(entity: Entity): Schema {
    const result = { ...entity };

    return result as unknown as Schema;
  }
}
