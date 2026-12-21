import { useEffect, useRef } from 'react'
import type { Unit } from '../types'
import { unitStatus, type UnitStatus } from '../unitStatus'
import { StatusFilter, type StatusFilterValue } from './StatusFilter'

type UnitTableProps = {
  units: Unit[]
  selectedUnitId: number | null
  onSelectUnit: (id: number) => void
  statusFilter: StatusFilterValue
  onStatusFilterChange: (value: StatusFilterValue) => void
}

const STATUS_CLASS: Record<UnitStatus, string> = {
  OK: 'status-ok',
  Low: 'status-low',
  Critical: 'status-critical',
}

export function UnitTable({
  units,
  selectedUnitId,
  onSelectUnit,
  statusFilter,
  onStatusFilterChange,
}: UnitTableProps) {
  const selectedRowRef = useRef<HTMLTableRowElement>(null)

  useEffect(() => {
    selectedRowRef.current?.scrollIntoView({ block: 'nearest' })
  }, [selectedUnitId])

  return (
    <aside className="unit-panel">
      <h1>Units</h1>
      <StatusFilter value={statusFilter} onChange={onStatusFilterChange} />
      <div className="unit-table-wrap">
        <table className="unit-table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Fuel</th>
              <th scope="col">Water</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {units.map((unit) => {
              const status = unitStatus(unit)
              const selected = unit.id === selectedUnitId

              return (
                <tr
                  key={unit.id}
                  ref={selected ? selectedRowRef : undefined}
                  className={selected ? 'selected' : undefined}
                  aria-selected={selected}
                  tabIndex={0}
                  onClick={() => onSelectUnit(unit.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      onSelectUnit(unit.id)
                    }
                  }}
                >
                  <td>{unit.name}</td>
                  <td>{unit.supplies.fuel}%</td>
                  <td>{unit.supplies.water}%</td>
                  <td>
                    <span className={`status-pill ${STATUS_CLASS[status]}`}>
                      {status}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </aside>
  )
}
