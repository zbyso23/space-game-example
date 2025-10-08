export type Option<T extends string = string> = {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface SelectProps<T extends string = string> {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  underline?: boolean;
}