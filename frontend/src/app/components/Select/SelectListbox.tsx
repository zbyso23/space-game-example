'use client';

import { useState } from 'react';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';
import { SelectProps } from './types';

export function SelectListbox({
  options,
  value,
  onChange,
  placeholder = 'Select…',
  disabled,
  className,
}: SelectProps) {
  const [selected, setSelected] = useState(value)

  const handleChange = (val: string) => {
    setSelected(val)
    onChange(val)
  }

  return (
    <Listbox value={selected} onChange={handleChange} disabled={disabled}>
      <div className={clsx('relative', className)}>
        <ListboxButton className="w-full flex justify-between items-center border rounded-lg bg-white py-2 px-3 text-gray-900 focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
          {options.find(o => o.value === selected)?.label ?? placeholder}
          <ChevronUpDownIcon className="h-5 w-5 text-gray-500" />
        </ListboxButton>
        <ListboxOptions className="absolute z-10 mt-1 w-full bg-white border rounded-lg shadow-lg">
          {options.map(o => (
            <ListboxOption
              key={o.value}
              value={o.value}
              className={({ active }) =>
                clsx(
                  'cursor-pointer select-none px-3 py-2',
                  active ? 'bg-blue-100 text-blue-900' : 'text-gray-900'
                )
              }
            >
              {({ selected }) => (
                <div className="flex items-center justify-between">
                  {o.icon}
                  <span>{o.label}</span>
                  {selected && <CheckIcon className="h-4 w-4 text-blue-600" />}
                </div>
              )}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  )
}
