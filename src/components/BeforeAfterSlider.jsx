import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

// Draggable before/after image comparison slider.
const AFTER_FALLBACK = "/images/gallery/old-29.jpg";

export default function BeforeAfterSlider({
  before = "/images/home-before.jpg",
  after = "/images/home-after.jpg",
  beforeLabel = "Before",
  afterLabel = "After",
  className = "",
}) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className={`relative select-none overflow-hidden rounded-2xl shadow-2xl ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {/* After (full) */}
      <img src={after} alt="Lush new turf lawn" onError={(e) => { if (e.currentTarget.src !== AFTER_FALLBACK) e.currentTarget.src = AFTER_FALLBACK; }} className="block w-full h-full object-cover pointer-events-none" draggable={false} />
      <span className="absolute bottom-3 right-3 rounded-full bg-brand-green/90 px-3 py-1 text-xs font-bold text-white">
        {afterLabel}
      </span>

      {/* Before (clipped) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ width: `${pos}%` }}>
        <img
          src={before}
          alt="Old dead grass lawn"
          className="block h-full w-full object-cover"
          style={{ width: containerRef.current ? containerRef.current.offsetWidth : "100%", maxWidth: "none" }}
          draggable={false}
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-slate-800/85 px-3 py-1 text-xs font-bold text-white">
          {beforeLabel}
        </span>
      </div>

      {/* Handle */}
      <div className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]" style={{ left: `calc(${pos}% - 2px)` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center h-11 w-11 rounded-full bg-white text-brand-green shadow-lg ring-2 ring-brand-gold cursor-ew-resize">
          <MoveHorizontal size={20} />
        </div>
      </div>
    </div>
  );
}
