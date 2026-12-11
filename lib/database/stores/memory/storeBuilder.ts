import type { Json } from '@/types';

export default class MemoryStoreBuilder<Entity> {
  private __items: Json<Entity>;

  constructor() {
    this.__items = {};
  }

  async create(entity: Entity): Promise<Entity> {
    const id = this.getNextId();

    this.__items[id] = entity as unknown as Json<Entity>;

    return entity;
  }
  private getNextId(): string {
    return String(Object.keys(this.__items).length + 1);
  }
}
