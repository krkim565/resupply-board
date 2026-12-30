import type { Unit, UpdateUnitEvent } from '../types'

const SUPPLY_KEYS = ['fuel', 'water', 'food', 'ammo'] as const

type SupplyKey = (typeof SUPPLY_KEYS)[number]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isSupplyKey(value: string): value is SupplyKey {
  return (SUPPLY_KEYS as readonly string[]).includes(value)
}

function parseSupplies(
  value: unknown,
  requireAll: boolean,
): Unit['supplies'] | Partial<Unit['supplies']> | null {
  if (!isRecord(value)) return null

  const keys = Object.keys(value)
  if (requireAll && keys.length !== SUPPLY_KEYS.length) return null

  const supplies: Partial<Unit['supplies']> = {}
  for (const key of keys) {
    if (!isSupplyKey(key) || !isFiniteNumber(value[key])) return null
    supplies[key] = value[key]
  }

  if (requireAll) {
    for (const key of SUPPLY_KEYS) {
      if (supplies[key] === undefined) return null
    }
    return supplies as Unit['supplies']
  }

  return supplies
}

export function parseUnit(value: unknown): Unit | null {
  if (!isRecord(value)) return null
  if (!isFiniteNumber(value.id) || typeof value.name !== 'string') return null
  if (!isRecord(value.location)) return null
  if (!isFiniteNumber(value.location.lat) || !isFiniteNumber(value.location.lng)) {
    return null
  }

  const supplies = parseSupplies(value.supplies, true)
  if (!supplies || !isFiniteNumber(value.updatedAt) || !isFiniteNumber(value.version)) {
    return null
  }

  return {
    id: value.id,
    name: value.name,
    location: { lat: value.location.lat, lng: value.location.lng },
    supplies: supplies as Unit['supplies'],
    updatedAt: value.updatedAt,
    version: value.version,
  }
}

export function parseUnitList(value: unknown): Unit[] | null {
  if (!Array.isArray(value)) return null

  const units: Unit[] = []
  const seenIds = new Set<number>()
  for (const item of value) {
    const unit = parseUnit(item)
    if (!unit || seenIds.has(unit.id)) return null
    seenIds.add(unit.id)
    units.push(unit)
  }
  return units
}

export function parseUpdateUnitEvent(value: unknown): UpdateUnitEvent | null {
  if (!isRecord(value)) return null

  if (value.eventType === 'Add') {
    const unit = parseUnit(value.unit)
    return unit ? { eventType: 'Add', unit } : null
  }

  if (value.eventType === 'Update') {
    if (!isFiniteNumber(value.unitId) || !isFiniteNumber(value.version)) return null
    const unitUpdate = parseSupplies(value.unitUpdate, false)
    if (!unitUpdate) return null
    return {
      eventType: 'Update',
      unitId: value.unitId,
      version: value.version,
      unitUpdate,
    }
  }

  if (value.eventType === 'Delete') {
    if (!isFiniteNumber(value.unitId) || !isFiniteNumber(value.version)) return null
    return {
      eventType: 'Delete',
      unitId: value.unitId,
      version: value.version,
    }
  }

  return null
}
