"use client";

import { useEffect, useState } from "react";

/** Cửa lùa 2 cánh mở ra (mượt hơn hinge 3D) */
export function DoorOpen({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<"play" | "done">("play");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      return;
    }
  }, []);

  return (
    <div className="relative overflow-hidden">
      {children}

      {phase === "play" ? (
        <div
          className="door-stage pointer-events-none absolute inset-0 z-20"
          aria-hidden
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) return;
            // chỉ kết thúc khi cánh phải xong (tránh fire 2 lần lộn xộn)
            const el = e.target as HTMLElement;
            if (el.classList.contains("door-leaf-right")) {
              setPhase("done");
            }
          }}
        >
          <div className="door-leaf door-leaf-left">
            <div className="door-pane" />
            <div className="door-frame-edge door-frame-edge-right" />
            <div className="door-grip door-grip-right" />
          </div>
          <div className="door-leaf door-leaf-right">
            <div className="door-pane" />
            <div className="door-frame-edge door-frame-edge-left" />
            <div className="door-grip door-grip-left" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
