import type { Unit } from '../types'
import { minSupplyPercent, statusColor } from '../unitStatus'

export function unitsToGeoJSON(units: Unit[]) {
  return {
    type: 'FeatureCollection' as const,
    features: units.map((unit) => ({
      type: 'Feature' as const,
      id: unit.id,
      geometry: {
        type: 'Point' as const,
        coordinates: [unit.location.lng, unit.location.lat],
      },
      properties: {
        id: unit.id,
        name: unit.name,
        minSupply: minSupplyPercent(unit),
        statusColor: statusColor(unit),
      },
    })),
  }
}
