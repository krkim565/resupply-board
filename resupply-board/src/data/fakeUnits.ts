import type { Unit } from '../types'

const now = Date.now()

export const FAKE_UNITS: Unit[] = [
  {
    id: 1,
    name: 'Alpha Company',
    location: { lat: 35.42, lng: -117.61 },
    supplies: { fuel: 82, water: 74, food: 68, ammo: 91 },
    updatedAt: now,
    version: 1,
  },
  {
    id: 2,
    name: 'Bravo Company',
    location: { lat: 35.18, lng: -117.28 },
    supplies: { fuel: 41, water: 55, food: 48, ammo: 62 },
    updatedAt: now,
    version: 1,
  },
  {
    id: 3,
    name: 'Charlie Company',
    location: { lat: 35.61, lng: -117.92 },
    supplies: { fuel: 18, water: 22, food: 31, ammo: 12 },
    updatedAt: now,
    version: 1,
  },
  {
    id: 4,
    name: 'Delta Company',
    location: { lat: 34.95, lng: -117.55 },
    supplies: { fuel: 67, water: 71, food: 58, ammo: 80 },
    updatedAt: now,
    version: 1,
  },
  {
    id: 5,
    name: 'Echo Company',
    location: { lat: 35.33, lng: -116.98 },
    supplies: { fuel: 29, water: 38, food: 44, ammo: 27 },
    updatedAt: now,
    version: 1,
  },
  {
    id: 6,
    name: 'Foxtrot Company',
    location: { lat: 35.72, lng: -117.41 },
    supplies: { fuel: 9, water: 14, food: 21, ammo: 33 },
    updatedAt: now,
    version: 1,
  },
  {
    id: 7,
    name: 'Golf Company',
    location: { lat: 35.05, lng: -118.05 },
    supplies: { fuel: 76, water: 63, food: 81, ammo: 54 },
    updatedAt: now,
    version: 1,
  },
  {
    id: 8,
    name: 'Hotel Company',
    location: { lat: 34.82, lng: -117.18 },
    supplies: { fuel: 36, water: 28, food: 52, ammo: 40 },
    updatedAt: now,
    version: 1,
  },
]
