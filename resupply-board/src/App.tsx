import { useEffect, useMemo, useState } from 'react'
import { Map } from './components/Map'
import { UnitTable } from './components/UnitTable'
import type { StatusFilterValue } from './components/StatusFilter'
import { FAKE_UNITS } from './data/fakeUnits'
import { applyEvent } from './realtime/applyEvent'
import { createMockSocket } from './realtime/mockSocket'
import { parseUnitList, parseUpdateUnitEvent } from './realtime/parseEvent'
import type { Unit } from './types'
import { unitStatus } from './unitStatus'
import './App.css'

function App() {
  const [units, setUnits] = useState<Unit[]>(() => structuredClone(FAKE_UNITS))
  const [selectedUnitId, setSelectedUnitId] = useState<number | null>(null)
  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>('All')

  const filteredUnits = useMemo(() => {
    if (statusFilter === 'All') return units
    return units.filter((unit) => unitStatus(unit) === statusFilter)
  }, [units, statusFilter])

  if (
    selectedUnitId !== null &&
    !filteredUnits.some((unit) => unit.id === selectedUnitId)
  ) {
    setSelectedUnitId(null)
  }

  useEffect(() => {
    const socket = createMockSocket()

    const onSnapshot = (payload: unknown) => {
      const next = parseUnitList(payload)
      if (!next) return
      setUnits(next)
    }

    const onUnit = (payload: unknown) => {
      const event = parseUpdateUnitEvent(payload)
      if (!event) return
      setUnits((prev) => applyEvent(prev, event))
    }

    socket.on('snapshot', onSnapshot)
    socket.on('unit', onUnit)
    socket.connect()

    return () => {
      socket.disconnect()
      socket.off('snapshot', onSnapshot)
      socket.off('unit', onUnit)
    }
  }, [])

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
