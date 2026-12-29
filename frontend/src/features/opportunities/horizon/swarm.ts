export type SwarmItem = { id: string; x: number; radius: number }

const STEP = 4
const GAP = 3

type Placed = SwarmItem & { y: number }

const overlap = (item: SwarmItem, y: number, placed: Placed[]) =>
  placed.reduce((sum, other) => {
    const distance = Math.hypot(item.x - other.x, y - other.y)
    return sum + Math.max(0, item.radius + other.radius + GAP - distance)
  }, 0)

const offsets = (limit: number) =>
  Array.from({ length: Math.floor(limit / STEP) + 1 }, (_, index) => index * STEP).flatMap(
    (offset) => (offset === 0 ? [0] : [-offset, offset]),
  )

export function swarm(items: SwarmItem[], height: number): Map<string, number> {
  const placed = [...items]
    .sort((a, b) => b.radius - a.radius)
    .reduce<Placed[]>((done, item) => {
      const centre = height / 2
      const best = offsets(centre - item.radius - GAP)
        .map((offset) => ({ y: centre + offset, cost: overlap(item, centre + offset, done) }))
        .reduce((lowest, option) => (option.cost < lowest.cost ? option : lowest))
      return [...done, { ...item, y: best.y }]
    }, [])

  return new Map(placed.map(({ id, y }) => [id, y]))
}
