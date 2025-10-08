export const ucFirst = (value: string) => {
  if (value.length === 0) return value;
  return `${value[0].toUpperCase()}${value.substring(1)}`;
}