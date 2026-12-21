# Resupply Board

## About

Soldiers in the military move in units. Units translate to roughly 100 soldiers. Each unit is in one place and carries limited fuel, water, food, and ammunition. Thus, we need to know which units are nearing their limit and need to be resupplied. We need to know their current supply status and where they are located in the map.

Essentially our app answers **“who needs supplies next and where are they?”**

A logistician needs to see every unit’s supply levels and spot who’s running low:

- **Map** of units
- **Table** of units along with their fuel, water, and status

## Data model

```ts
type Unit = {
  id: number
  name: string // "Alpha Company"
  location: { lat: number; lng: number }
  supplies: { fuel: number; water: number; food: number; ammo: number } // percent remaining
  updatedAt: number // when we last heard from this unit
  version: number // goes up with each update
}
```

## Run locally

```bash
npm install
npm run dev
```
