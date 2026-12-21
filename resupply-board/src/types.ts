export type Unit = {
  id: number
  name: string
  location: { lat: number; lng: number }
  supplies: { fuel: number; water: number; food: number; ammo: number }
  updatedAt: number
  version: number
}
