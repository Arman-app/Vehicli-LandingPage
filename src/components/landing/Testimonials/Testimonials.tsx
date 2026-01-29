

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const items = [
  {
    name: "Sarah J.",
    role: "Driver",
    rating: 4.9,
    text: "The mechanic arrived quickly and fixed my car in my driveway. Super convenient and professional.",
  },
  {
    name: "Mark T.",
    role: "Car Owner",
    rating: 5.0,
    text: "Transparent pricing and great communication. I’d absolutely use this service again.",
  },
  {
    name: "Emily R.",
    role: "Commuter",
    rating: 4.9,
    text: "Saved me a tow truck fee and repaired my car on the spot. Lifesaver.",
  },
  {
    name: "Jason K.",
    role: "Fleet Manager",
    rating: 5.0,
    text: "Fast scheduling, clear updates, and the repair quality was excellent. Highly recommended.",
  },
];

const MAX_CARD_W = 640;

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M10 1.6l2.35 5.06 5.54.52-4.2 3.67 1.25 5.4L10 13.75 5.06 16.25l1.25-5.4-4.2-3.67 5.54-.52L10 1.6z"
      />
    </svg>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = useMemo(
    () =>
      name
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase(),
    [name]
  );

  return (
    <div className="h-12 w-12 rounded-full bg-slate-200 ring-4 ring-white grid place-items-center text-slate-700 font-semibold">
      {initials}
    </div>
  );
}

// اندازه‌گیری عرض یک المنت با ResizeObserver
function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, width] as const;
}

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(1);
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const next = () => setIndex((i) => mod(i + 1, items.length));
  // const prev = () => setIndex((i) => mod(i - 1, items.length));

  // stage width
  const [stageRef, stageW] = useElementWidth<HTMLDivElement>();

  // کارت باید داخل stage جا بشه
  const cardW = useMemo(() => {
    if (!stageW) return MAX_CARD_W;
    return Math.min(MAX_CARD_W, Math.max(280, stageW - 24));
  }, [stageW]);

  // GAP هم ریسپانسیو
  const gap = cardW < 520 ? 20 : 56;

  // --- ارتفاع stage داینامیک بر اساس کارت فعال ---
  const [activeH, setActiveH] = useState(0);
  const activeCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = activeCardRef.current;
    if (!el) return;

    const update = () => {
      setActiveH(Math.ceil(el.getBoundingClientRect().height));
    };

    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => ro.disconnect();
  }, [index, cardW]);

  const extraY = cardW < 520 ? 110 : 90; // فضای امن برای سایه/فاصله
  const stageH = activeH ? activeH + extraY : cardW < 520 ? 420 : 320;

  // autoplay
  useEffect(() => {
    if (reduceMotion || paused) return;
    const id = setInterval(next, 4500);
    return () => clearInterval(id);
  }, [paused, reduceMotion]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="py-10">
      <div
        className="relative mx-auto max-w-6xl px-4 sm:px-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            What Our Customers Say
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#00A592]" />
          <p className="mt-3 text-sm text-slate-600">Real feedback from real drivers.</p>
        </div>

        {/* stage */}
        <div
          ref={stageRef}
          className="relative w-full overflow-hidden"
          style={{ height: stageH }}
        >
          {/* fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent" />

          {items.map((t, i) => {
            let raw = i - index;
            if (raw > items.length / 2) raw -= items.length;
            if (raw < -items.length / 2) raw += items.length;

            const isActive = raw === 0;

            return (
              <motion.button
                key={t.name + i}
                type="button"
                onClick={() => setIndex(i)}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-left"
                style={{ width: cardW }}
                initial={false}
                animate={{
                  x: raw * (cardW + gap),
                  scale: isActive ? 1 : 0.92,
                  opacity: isActive ? 1 : 0.18,
                  filter: isActive ? "blur(0px)" : "blur(0.6px)",
                  pointerEvents: isActive ? "auto" : "none",
                }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              >
                <div
                  ref={
                    isActive
                      ? (el) => {
                          activeCardRef.current = el;
                        }
                      : undefined
                  }
                  className={[
                    "rounded-[28px] border border-slate-200 bg-white",
                    isActive
                      ? "shadow-[0_20px_60px_-25px_rgba(0,0,0,0.25)]"
                      : "shadow-sm",
                  ].join(" ")}
                >
                  {/* متن */}
                  <div className="px-6 sm:px-10 pt-8 sm:pt-10">
                    <p className="font-serif text-[18px] sm:text-[20px] leading-relaxed text-slate-700">
                      {t.text}
                    </p>
                  </div>

                  <div className="mx-6 sm:mx-10 mt-6 sm:mt-8 h-px bg-slate-100" />

                  {/* فوتر کارت */}
                  <div className="flex items-center justify-between px-6 sm:px-10 pt-5 sm:pt-6 pb-6">
                    <div className="flex items-center gap-4">
                      <Avatar name={t.name} />
                      <div>
                        <div className="text-base sm:text-lg font-semibold text-slate-900">
                          {t.name}
                        </div>
                        <div className="text-xs sm:text-sm text-slate-500">{t.role}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-amber-500">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          {Array.from({ length: 5 }).map((_, k) => (
                            <Star key={k} className="h-4 w-4" />
                          ))}
                        </div>
                        <div className="mt-1 text-[11px] sm:text-xs text-slate-500">
                          {t.rating.toFixed(1)} ratings
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* dots */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            {items.map((_, i) => {
              const active = i === index;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={[
                    "h-2.5 w-2.5 rounded-full transition",
                    active ? "bg-slate-500" : "bg-slate-200 hover:bg-slate-300",
                  ].join(" ")}
                  aria-label={`Go to slide ${i + 1}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
