import type { Unit } from './types'

export function minSupplyPercent(unit: Unit): number {
  const { fuel, water, food, ammo } = unit.supplies
  return Math.min(fuel, water, food, ammo)
}

export function cssToken(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

export type UnitStatus = 'OK' | 'Low' | 'Critical'

export function unitStatus(unit: Unit): UnitStatus {
  const min = minSupplyPercent(unit)
  if (min >= 50) return 'OK'
  if (min >= 25) return 'Low'
  return 'Critical'
}

export function statusColor(unit: Unit): string {
  const status = unitStatus(unit)
  if (status === 'OK') return cssToken('--status-ok')
  if (status === 'Low') return cssToken('--status-warn')
  return cssToken('--status-critical')
}
