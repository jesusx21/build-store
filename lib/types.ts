export type UUIDv4 = (
  `${string}-${string}-4${string}-${'8' | '9' | 'a' | 'b' | 'A' | 'B'}${string}-${string}`
);

export type Json<Value = unknown> = Record<string, Value>;

export type Class<T> = new (...args: unknown[]) => T;

export type GenerateId = () => UUIDv4;

export type StoreBuilderParams = {
  generateId: GenerateId;
};
