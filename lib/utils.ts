import type { UUIDv4 } from './types';

const UUID_V4_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUUIDv4(value: string): value is UUIDv4 {
  return UUID_V4_PATTERN.test(value);
}

export function isNil(value: unknown): value is null | undefined {
  return value === null || value === undefined;
}

export function omit<T extends object, K extends keyof T>(obj: T, ...keys: K[]): Omit<T, K> {
  const result = { ...obj };

  for (const key of keys) {
    delete result[key];
  }

  return result;
}
