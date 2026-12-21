import { useEffect, useMemo, useState } from 'react'
import { Map } from './components/Map'
import { UnitTable } from './components/UnitTable'
import type { StatusFilterValue } from './components/StatusFilter'
import { FAKE_UNITS } from './data/fakeUnits'
import { unitStatus } from './unitStatus'
import './App.css'

function App() {
  const [selectedUnitId, setSelectedUnitId] = useState<number | null>(null)
  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>('All')

  const filteredUnits = useMemo(() => {
    if (statusFilter === 'All') return FAKE_UNITS
    return FAKE_UNITS.filter((unit) => unitStatus(unit) === statusFilter)
  }, [statusFilter])

  useEffect(() => {
    if (selectedUnitId === null) return
    const stillVisible = filteredUnits.some((unit) => unit.id === selectedUnitId)
    if (!stillVisible) setSelectedUnitId(null)
  }, [filteredUnits, selectedUnitId])

  return (
    <div className="board">
      <Map
        className="map"
        units={filteredUnits}
        selectedUnitId={selectedUnitId}
        onSelectUnit={setSelectedUnitId}
      />
      <UnitTable
        units={filteredUnits}
        selectedUnitId={selectedUnitId}
        onSelectUnit={setSelectedUnitId}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
    </div>
  )
}

export default App
