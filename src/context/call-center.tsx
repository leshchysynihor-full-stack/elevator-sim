/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useRef } from "react";
import { type ElevatorSnapshot, selectElevator } from "../logic/eta";

type ElevatorAPI = {
  getSnapshot: () => ElevatorSnapshot;
  enqueue: (floor: number) => void;
};

type Ctx = {
  register: (id: string, api: ElevatorAPI) => void;
  unregister: (id: string) => void;
  request: (floor: number) => void;
};

const C = createContext<Ctx | null>(null);

export function CallCenterProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const map = useRef(new Map<string, ElevatorAPI>());

  const register = useCallback((id: string, api: ElevatorAPI) => {
    map.current.set(id, api);
  }, []);

  const unregister = useCallback((id: string) => {
    map.current.delete(id);
  }, []);

  const request = useCallback((floor: number) => {
    const snapshots: ElevatorSnapshot[] = [];
    map.current.forEach((api) => {
      snapshots.push(api.getSnapshot());
    });
    const chosenId = selectElevator(snapshots, floor);
    if (!chosenId) return;
    const chosen = map.current.get(chosenId);
    if (!chosen) return;
    chosen.enqueue(floor);
  }, []);

  const value = useMemo(
    () => ({ register, unregister, request }),
    [register, unregister, request]
  );
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useCallCenter() {
  const ctx = useContext(C);
  if (!ctx)
    throw new Error("useCallCenter must be used within CallCenterProvider");
  return ctx;
}
