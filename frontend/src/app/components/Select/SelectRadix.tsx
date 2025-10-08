'use client'
import * as Select from '@radix-ui/react-select'
import { ChevronDownIcon, CheckIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { SelectProps } from './types'

export function SelectRadix<T extends string>({
  options,
  value,
  onChange,
  placeholder = 'Select…',
  disabled,
  className,
  underline,
}: SelectProps<T>) {
  return (
    <Select.Root value={value} onValueChange={onChange} disabled={disabled}>
      <Select.Trigger
        className={clsx(
          'inline-flex w-full items-center justify-between border bg-white px-3 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 disabled:opacity-50',
          underline && 'border-b-2 border-blue-500',
          className
        )}
      >
        <Select.Value placeholder={placeholder} />
        <Select.Icon>
          <ChevronDownIcon className="h-5 w-5 text-gray-500" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content className="z-50 mt-1 overflow-hidden rounded-lg border bg-white shadow-lg">
          <Select.Viewport>
            {options.map(o => (
              <Select.Item
                key={o.value}
                value={o.value}
                className="cursor-pointer px-3 py-2 flex items-center justify-between text-gray-900 hover:bg-blue-100 data-[state=checked]:text-blue-700"
              >
                <div className="flex items-center gap-2">
                  {o.icon}
                  <Select.ItemText>{o.label}</Select.ItemText>
                </div>
                <Select.ItemIndicator>
                  <CheckIcon className="h-4 w-4 text-blue-600" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}
