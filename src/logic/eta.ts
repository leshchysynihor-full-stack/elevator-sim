export type ElevatorSnapshot = {
  id: string;
  currentFloor: number;
  queueLength: number;
  secPerFloor: number;
  dwellMs: number;
};

export function travelSeconds(a: number, b: number, secPerFloor: number) {
  return Math.max(Math.abs(a - b) * secPerFloor, 0);
}

export function etaToFloor(s: ElevatorSnapshot, callFloor: number) {
  const move = travelSeconds(s.currentFloor, callFloor, s.secPerFloor);
  const dwell = (s.queueLength * s.dwellMs) / 1000;
  return move + dwell;
}

export function selectElevator(
  snapshots: ElevatorSnapshot[],
  callFloor: number
) {
  if (snapshots.length === 0) return null;
  let best = snapshots[0];
  let bestEta = etaToFloor(best, callFloor);
  for (let i = 1; i < snapshots.length; i++) {
    const e = snapshots[i];
    const eEta = etaToFloor(e, callFloor);
    if (eEta < bestEta) {
      best = e;
      bestEta = eEta;
    }
  }
  return best.id;
}
