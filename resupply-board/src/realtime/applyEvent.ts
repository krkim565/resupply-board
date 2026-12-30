import type { Unit, UpdateUnitEvent } from '../types'

export function applyEvent(units: Unit[], event: UpdateUnitEvent): Unit[] {
  switch (event.eventType) {
    case 'Add': {
      const index = units.findIndex((unit) => unit.id === event.unit.id)
      if (index === -1) return [...units, structuredClone(event.unit)]
      if (event.unit.version <= units[index].version) return units
      const next = units.slice()
      next[index] = structuredClone(event.unit)
      return next
    }
    case 'Update': {
      const index = units.findIndex((unit) => unit.id === event.unitId)
      if (index === -1) return units
      const current = units[index]
      if (event.version <= current.version) return units
      const next = units.slice()
      next[index] = {
        ...current,
        supplies: { ...current.supplies, ...event.unitUpdate },
        version: event.version,
        updatedAt: Date.now(),
      }
      return next
    }
    case 'Delete': {
      const index = units.findIndex((unit) => unit.id === event.unitId)
      if (index === -1) return units
      if (event.version <= units[index].version) return units
      return units.filter((unit) => unit.id !== event.unitId)
    }
  }
}
