import { FAKE_UNITS } from '../data/fakeUnits'
import type { Unit, UpdateUnitEvent } from '../types'

const SUPPLY_KEYS = ['fuel', 'water', 'food', 'ammo'] as const
const TICK_MS = 5000

type UnitListener = (event: UpdateUnitEvent) => void

const units: Unit[] = structuredClone(FAKE_UNITS)
const listeners = new Set<UnitListener>()
let intervalId: number | undefined

function tick() {
  if (units.length === 0) return

  const index = Math.floor(Math.random() * units.length)
  const unit = units[index]
  const key = SUPPLY_KEYS[Math.floor(Math.random() * SUPPLY_KEYS.length)]
  const drop = 1 + Math.floor(Math.random() * 10)
  const nextValue = Math.max(0, unit.supplies[key] - drop)
  const version = unit.version + 1

  units[index] = {
    ...unit,
    supplies: { ...unit.supplies, [key]: nextValue },
    version,
    updatedAt: Date.now(),
  }

  const event: UpdateUnitEvent = {
    eventType: 'Update',
    unitId: unit.id,
    version,
    unitUpdate: { [key]: nextValue },
  }

  for (const listener of listeners) {
    listener(structuredClone(event))
  }
}

function start() {
  if (intervalId !== undefined) return
  intervalId = window.setInterval(tick, TICK_MS)
}

function stop() {
  if (intervalId === undefined) return
  window.clearInterval(intervalId)
  intervalId = undefined
}

start()

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    stop()
  })
}

export function getServerUnits(): Unit[] {
  return structuredClone(units)
}

export function subscribeToUnitEvents(listener: UnitListener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
