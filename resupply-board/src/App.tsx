import { useState } from 'react'
import { Map } from './components/Map'
import { UnitTable } from './components/UnitTable'
import { FAKE_UNITS } from './data/fakeUnits'
import './App.css'

function App() {
  const [selectedUnitId, setSelectedUnitId] = useState<number | null>(null)

  return (
    <div className="board">
      <Map
        className="map"
        units={FAKE_UNITS}
        selectedUnitId={selectedUnitId}
        onSelectUnit={setSelectedUnitId}
      />
      <UnitTable
        units={FAKE_UNITS}
        selectedUnitId={selectedUnitId}
        onSelectUnit={setSelectedUnitId}
      />
    </div>
  )
}

export default App
