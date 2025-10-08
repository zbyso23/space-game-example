import { parseAsString, useQueryState } from 'nuqs';

export function useNonNullQueryState<T extends string>(
  key: string,
  defaultValue: T
): [T, (v: T) => void] {
  const [value, setValue] = useQueryState(
    key,
    parseAsString.withDefault(defaultValue)
  );
  return [(value ?? defaultValue) as T, setValue as (v: T) => void];
}