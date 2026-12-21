export type DropdownOption<T extends string> = {
  value: T
  label: string
}

type DropdownProps<T extends string> = {
  value: T
  options: DropdownOption<T>[]
  onChange: (value: T) => void
  id?: string
  'aria-label'?: string
}

export function Dropdown<T extends string>({
  value,
  options,
  onChange,
  id,
  'aria-label': ariaLabel,
}: DropdownProps<T>) {
  return (
    <select
      id={id}
      className="dropdown"
      aria-label={ariaLabel}
      value={value}
      onChange={(event) => onChange(event.target.value as T)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
