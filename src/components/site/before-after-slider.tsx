"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export function BeforeAfterSlider({
  before,
  after,
  beforeAlt = "تصویر قبل از درمان",
  afterAlt = "تصویر بعد از درمان",
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let p = ((clientX - rect.left) / rect.width) * 100;
    p = Math.max(2, Math.min(98, p));
    setPos(p);
  }, []);

  // Pointer handlers live ONLY on the handle button, so touching the images
  // never starts a drag — the page scrolls normally on mobile.
  const onPointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    dragging.current = false;
    (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setPos((p) => Math.max(2, p - 4));
    } else if (e.key === "ArrowRight") {
      setPos((p) => Math.min(98, p + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-3xl border border-border bg-secondary shadow-soft"
    >
      {/* After (base, full) — no pointer handlers, allows normal page scroll */}
      <img
        src={after}
        alt={afterAlt}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        draggable={false}
        loading="lazy"
      />
      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ink/55 px-3 py-1 text-[11px] font-semibold text-cream backdrop-blur">
        بعد
      </span>

      {/* Before (clipped overlay) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={before}
          alt={beforeAlt}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
          loading="lazy"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-ink/55 px-3 py-1 text-[11px] font-semibold text-cream backdrop-blur">
          قبل
        </span>
      </div>

      {/* Vertical divider line — visual only, never captures touch */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.25)]"
        style={{ left: `${pos}%` }}
      />

      {/* Handle — the ONLY element that can drag the slider.
          touch-action:none ensures that touching it drags the slider instead
          of scrolling the page. A larger invisible pad gives a comfortable
          mobile touch target around the visible circle. */}
      <div
        className="absolute z-20"
        style={{ left: `${pos}%`, top: "50%", transform: "translate(-50%, -50%)" }}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label="اسلایدر مقایسه قبل و بعد"
          aria-valuemin={2}
          aria-valuemax={98}
          aria-valuenow={Math.round(pos)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          style={{ touchAction: "none" }}
          className="flex h-16 w-16 cursor-ew-resize items-center justify-center rounded-full outline-none ring-gold/40 focus-visible:ring-4"
        >
          {/* Invisible enlarged hit area is the 64px box above; visible knob below */}
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-white/95 text-golddark shadow-soft-lg transition-transform hover:scale-105">
            <MoveHorizontal className="h-5 w-5" />
          </span>
        </div>
      </div>
    </div>
  );
}
