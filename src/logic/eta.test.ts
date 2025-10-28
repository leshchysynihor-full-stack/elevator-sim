import { describe, it, expect } from "@jest/globals";
import {
  travelSeconds,
  etaToFloor,
  selectElevator,
  type ElevatorSnapshot,
} from "./eta";

describe("travelSeconds", () => {
  it("returns 0 when floors are the same", () => {
    expect(travelSeconds(3, 3, 0.6)).toBe(0);
  });

  it("returns correct time for positive delta", () => {
    expect(travelSeconds(1, 4, 0.5)).toBe(1.5);
    expect(travelSeconds(6, 2, 0.5)).toBe(2);
  });
});

describe("etaToFloor", () => {
  it("adds travel time and dwell time per queued stop", () => {
    const s: ElevatorSnapshot = {
      id: "A",
      currentFloor: 2,
      queueLength: 2,
      secPerFloor: 0.6,
      dwellMs: 900,
    };
    const eta = etaToFloor(s, 5);
    const expected = Math.abs(2 - 5) * 0.6 + 2 * (900 / 1000);
    expect(eta).toBeCloseTo(expected, 6);
  });
});

describe("selectElevator", () => {
  it("returns null for empty list", () => {
    expect(selectElevator([], 3)).toBeNull();
  });

  it("selects the elevator with minimal ETA", () => {
    const snapshots: ElevatorSnapshot[] = [
      {
        id: "A",
        currentFloor: 1,
        queueLength: 0,
        secPerFloor: 0.5,
        dwellMs: 1000,
      },
      {
        id: "B",
        currentFloor: 5,
        queueLength: 0,
        secPerFloor: 0.5,
        dwellMs: 1000,
      },
    ];
    const chosen = selectElevator(snapshots, 4);
    expect(chosen).toBe("B");
  });

  it("breaks ties by first occurrence", () => {
    const snapshots: ElevatorSnapshot[] = [
      {
        id: "A",
        currentFloor: 1,
        queueLength: 1,
        secPerFloor: 0.5,
        dwellMs: 1000,
      },
      {
        id: "B",
        currentFloor: 1,
        queueLength: 1,
        secPerFloor: 0.5,
        dwellMs: 1000,
      },
    ];
    const chosen = selectElevator(snapshots, 3);
    expect(chosen).toBe("A");
  });

  it("prefers farther elevator with shorter queue when ETA is smaller", () => {
    const snapshots: ElevatorSnapshot[] = [
      {
        id: "A",
        currentFloor: 2,
        queueLength: 3,
        secPerFloor: 0.6,
        dwellMs: 900,
      },
      {
        id: "B",
        currentFloor: 5,
        queueLength: 0,
        secPerFloor: 0.6,
        dwellMs: 900,
      },
    ];
    const chosen = selectElevator(snapshots, 6);
    const etaA = Math.abs(2 - 6) * 0.6 + 3 * 0.9;
    const etaB = Math.abs(5 - 6) * 0.6 + 0;
    expect(etaB).toBeLessThan(etaA);
    expect(chosen).toBe("B");
  });
});
