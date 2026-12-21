import type { UnitStatus } from '../unitStatus'
import { Dropdown } from './Dropdown'

export type StatusFilterValue = 'All' | UnitStatus

const STATUS_FILTER_OPTIONS: { value: StatusFilterValue; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'OK', label: 'OK' },
  { value: 'Low', label: 'Low' },
  { value: 'Critical', label: 'Critical' },
]

type StatusFilterProps = {
  value: StatusFilterValue
  onChange: (value: StatusFilterValue) => void
}

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  return (
    <div className="status-filter">
      <label htmlFor="status-filter">Status</label>
      <Dropdown
        id="status-filter"
        aria-label="Filter units by status"
        value={value}
        options={STATUS_FILTER_OPTIONS}
        onChange={onChange}
      />
    </div>
  )
}
