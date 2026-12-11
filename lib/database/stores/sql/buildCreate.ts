import type { Json } from '@/types';
import { CreateOptions } from './types';
import { SQLDatabaseError } from './errors';

export default function buildCreate<Entity, Schema = Json>(options: CreateOptions) {
  const { formatInput, formatOutput, buildQuery } = options;

  const create = async (entity: Entity): Promise<Entity> => {
    const dataToStore = formatInput ? formatInput(entity) : entity;

    let result: Schema;

    try {
      [result] = await buildQuery()
        .insert(dataToStore as unknown as Schema)
        .returning('*');
    } catch (error) {
      throw new SQLDatabaseError(error as Error);
    }

    return formatOutput ? formatOutput(result) : (result as unknown as Entity);
  };

  return create;
}
