import { useEffect, useMemo, useRef, useState } from "react"
import { useT } from "../i18n"
import { useCallCenter } from "../context/call-center"

type ElevatorState = "idle" | "moving" | "doorOpen"

type Props = {
  id: string
  floorsCount: number
  secPerFloor?: number
  dwellMs?: number
  label?: string
}

export default function Elevator({
  id,
  floorsCount,
  secPerFloor = 0.58,
  dwellMs = 900,
  label,
}: Props) {
  const { t } = useT()
  const { register, unregister, request } = useCallCenter()

  const floors = useMemo(
    () => Array.from({ length: floorsCount }, (_, i) => floorsCount - i),
    [floorsCount]
  )

  const [currentFloor, setCurrentFloor] = useState<number>(1)
  const [queue, setQueue] = useState<number[]>([])
  const [state, setState] = useState<ElevatorState>("idle")
  const [target, setTarget] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  const elevatorRef = useRef<HTMLDivElement | null>(null)
  const dwellTimer = useRef<number | null>(null)

  const moveEndAt = useRef<number | null>(null)
  const [nowMs, setNowMs] = useState<number>(() => performance.now())

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(performance.now()), 100)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    register(id, {
      getSnapshot: () => ({
        id,
        currentFloor,
        queueLength: queue.length,
        secPerFloor,
        dwellMs,
      }),
      enqueue: (floor: number) => addToQueue(floor),
    })
    return () => unregister(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, currentFloor, queue.length, secPerFloor, dwellMs])

  const FLOOR_PX = 72
  const CABIN_PX = 54

  const roundY = (floor: number) =>
    Math.round((floorsCount - floor) * FLOOR_PX + (FLOOR_PX - CABIN_PX) / 2)

  const setYInstant = (floor: number) => {
    const y = roundY(floor)
    if (elevatorRef.current) {
      elevatorRef.current.style.transitionDuration = "0s"
      elevatorRef.current.style.transform = `translate3d(0, ${y}px, 0)`
      void elevatorRef.current.offsetHeight
    }
  }

  const addToQueue = (floor: number) => {
    if (floor < 1 || floor > floorsCount) return
    if ((state === "idle" || state === "doorOpen") && floor === currentFloor && queue.length === 0) return
    setQueue((q) => {
      if (q[q.length - 1] === floor) return q
      return q.includes(floor) ? q : [...q, floor]
    })
  }

  const requestViaCenter = (floor: number) => {
    request(floor)
  }

  useEffect(() => {
    if (state === "idle" && queue.length > 0) {
      const [next, ...rest] = queue
      setQueue(rest)
      setTarget(next)
      setState("moving")

      const diff = Math.abs(next - currentFloor)
      const durationSec = Math.max(diff * secPerFloor, 0.01)
      moveEndAt.current = performance.now() + durationSec * 1000

      if (elevatorRef.current) {
        if (mounted) elevatorRef.current.classList.add("moving")
        elevatorRef.current.style.transitionProperty = "transform"
        elevatorRef.current.style.transitionTimingFunction = "cubic-bezier(.23,.71,.11,1)"
        elevatorRef.current.style.transitionDuration = `${durationSec}s`
      }

      const y = roundY(next)
      requestAnimationFrame(() => {
        if (elevatorRef.current)
          elevatorRef.current.style.transform = `translate3d(0, ${y}px, 0)`
      })
    }
  }, [state, queue, currentFloor, mounted, secPerFloor])

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.propertyName !== "transform") return
    if (state !== "moving" || target == null) return
    setYInstant(target)
    setCurrentFloor(target)
    setTarget(null)
    setState("doorOpen")
    moveEndAt.current = null
    if (dwellTimer.current) window.clearTimeout(dwellTimer.current)
    dwellTimer.current = window.setTimeout(() => {
      setState("idle")
      if (elevatorRef.current) elevatorRef.current.classList.remove("moving")
    }, dwellMs) as unknown as number
  }

  const direction =
    state === "moving" && target != null
      ? target > currentFloor
        ? "up"
        : "down"
      : "none"

  const startY = roundY(currentFloor)
  const nextTarget = state === "moving" && target != null ? target : queue[0] ?? null

  const etaSeconds = (() => {
    if (state === "moving" && moveEndAt.current) {
      return Math.max(0, (moveEndAt.current - nowMs) / 1000)
    }
    if (state === "doorOpen") {
      if (queue[0] != null) {
        return dwellMs / 1000 + Math.abs(queue[0] - currentFloor) * secPerFloor
      }
      return dwellMs / 1000
    }
    if (state === "idle" && queue[0] != null) {
      return Math.abs(queue[0] - currentFloor) * secPerFloor
    }
    return null
  })()

  const fmtETA = (s: number | null) => (s == null ? "—" : `${s.toFixed(1)}s`)

  return (
    <div>
      {label ? (
        <div style={{ fontWeight: 700, marginBottom: 8, textAlign: "center" }}>
          {label}
        </div>
      ) : null}

      <div className="building" style={{ height: floorsCount * FLOOR_PX }}>
        <div className="floors">
          {floors.map((n) => {
            const isOpenHere = n === currentFloor && state === "doorOpen"
            const queuedIndex = queue.indexOf(n)
            const cls =
              queuedIndex >= 0
                ? "floor queued"
                : isOpenHere
                ? "floor current"
                : "floor default"
            return (
              <div
                key={n}
                className={cls}
                onClick={() => requestViaCenter(n)}
                title={t("call_to_floor", { n })}
                style={{ position: "relative" }}
              >
                <div className="floor-number">{n}</div>
                <div style={{ fontSize: 12, opacity: 0.72 }}>
                  {queuedIndex >= 0 ? (
                    <>
                      {t("waiting")}
                      <span className="queue-dot" />
                    </>
                  ) : isOpenHere ? (
                    t("open")
                  ) : n === currentFloor && state !== "moving" ? (
                    "—"
                  ) : (
                    ""
                  )}
                </div>
                {queuedIndex >= 0 && (
                  <div className="queue-num">{queuedIndex + 1}</div>
                )}
              </div>
            )
          })}

          <div
            ref={elevatorRef}
            className={`elevator ${state === "doorOpen" ? "doors-open" : ""}`}
            onTransitionEnd={handleTransitionEnd}
            style={{ transform: `translate3d(0, ${startY}px, 0)` }}
          >
            <div className="elevator-inner">
              <div className="elevator-doors">
                <div className="elevator-door left" />
                <div className="elevator-door right" />
              </div>
              <div className="dir">
                {state === "moving"
                  ? direction === "up"
                    ? t("up")
                    : t("down")
                  : state === "doorOpen"
                  ? t("open")
                  : t("idle")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 12 }}>
        <div className="sub-panel">
          <div className="badge">
            {t("floors")}: {floorsCount}
          </div>
          <div className="badge">
            {t("current")}: {currentFloor}
          </div>
          <div className="badge">
            {t("next")}: {nextTarget ?? "—"}
          </div>
        </div>
        <div className="sub-panel">
          <div className="badge">
            ETA: {fmtETA(etaSeconds)}
          </div>
          <div className="badge">
            {t("state")}: {state === "doorOpen" ? t("open") : state === "idle" ? t("idle") : "—"}
          </div>
          <div className="badge">
            {t("dir")}: {state === "moving" ? (direction === "up" ? t("up") : t("down")) : "—"}
          </div>
          <div className="badge">
            {t("queue")}: {queue.join(", ") || "—"}
          </div>
        </div>
      </div>
    </div>
  )
}
