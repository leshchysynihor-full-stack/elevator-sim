export type BuildingConfig = {
  id: string
  title: string
  floors: number
  elevators: number
}

export const BUILDINGS: BuildingConfig[] = [
  { id: "A", title: "Building A", floors: 6, elevators: 1 },
  { id: "B", title: "Building B", floors: 8, elevators: 2 }
]
