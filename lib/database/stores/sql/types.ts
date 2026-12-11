import type { Knex } from 'knex';
import type { UUIDv4 } from '@/types';

type StoreFunctionOptions = {
  formatInput?: Function,
  formatOutput?: Function,
  buildQuery: () => Knex.QueryBuilder
}

export type CreateOptions = StoreFunctionOptions;
