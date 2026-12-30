import type { RouteCity, RouteEdge } from "@/interfaces/route.interface";

export const formatCities = (cities: readonly RouteCity[]) => cities.map(({ x, y }) => `${x} ${y}`).join(", ");

export const parseCities = (text: string): RouteCity[] => text
  .split(/[,;]+/)
  .filter((pair) => pair.trim() !== "")
  .map((pair) => {
    const [x, y] = pair.trim().split(/\s+/).map(Number);
    return { x, y };
  });

// The same road can be driven twice, there and back, so repeats are numbered.
export const nameRoads = (edges: readonly RouteEdge[]) => {
  const counts = new Map<string, number>();

  return edges.map(([from, to]) => {
    const road = `${Math.min(from, to)}-${Math.max(from, to)}`;
    const count = counts.get(road) ?? 0;
    counts.set(road, count + 1);

    return { key: `${road}-${count}`, from, to };
  });
};
