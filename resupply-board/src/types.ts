export type Unit = {
  id: number
  name: string
  location: { lat: number; lng: number }
  supplies: { fuel: number; water: number; food: number; ammo: number }
  updatedAt: number
  version: number
}

export type UpdateUnitEvent =
  | { eventType: 'Add'; unit: Unit }
  | {
      eventType: 'Update'
      unitId: number
      version: number
      unitUpdate: Partial<Unit['supplies']>
    }
  | { eventType: 'Delete'; unitId: number; version: number }
