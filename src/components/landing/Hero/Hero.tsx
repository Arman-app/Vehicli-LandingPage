

'use client';

import Link from "next/link";
import Image from "next/image";
import { MapPin, Navigation, MessageSquare, CalendarCheck, Car, Bike, Truck } from "lucide-react";

const BRAND = "#00A592";

function Chip({
  icon: Icon,
  label,
}: {
  icon: any;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
      <Icon className="h-3.5 w-3.5 text-emerald-600" />
      {label}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Map-like grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px),
            radial-gradient(circle at 20% 20%, rgba(0,165,146,0.18), transparent 55%),
            radial-gradient(circle at 85% 30%, rgba(15,23,42,0.10), transparent 50%)
          `,
          backgroundSize: "52px 52px, 52px 52px, auto, auto",
        }}
      />

      {/* soft blobs */}
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-[35%] bg-emerald-500/12 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-[42%] bg-lime-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-28">
        <div className="grid items-center gap-14 md:grid-cols-2">
          {/* LEFT */}
          <div>
            {/* Top micro badge */}
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white/70 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur">
              <MapPin className="h-4 w-4" />
              Map-first booking for shops & on-site service
            </div>

            {/* <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Find the right mechanic
              <br className="hidden md:block" />
               on the map — and book instantly
            </h1> */}

            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Find the right mechanic
              <br className="hidden md:block" />
              {" "}on the map — and book instantly
            </h1>


            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              Search by vehicle type, brand, and service. Choose a shop visit or request
              on-site help. After booking, chat with your mechanic and send photos/voice notes.
            </p>

            {/* Chips (signature look) */}
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip icon={Car} label="Car" />
              <Chip icon={Bike} label="Motorcycle" />
              <Chip icon={Truck} label="Other vehicles" />
              <Chip icon={MessageSquare} label="Chat with Mechanic" />
              <Chip icon={CalendarCheck} label="Time-slot booking" />
            </div>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="https://app.vehicli.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: BRAND,
                  boxShadow: `0 18px 35px ${BRAND}33`,
                }}
              >
                <Navigation className="h-4 w-4" />
                Open App & Book
              </Link>

              <Link
                href="#services"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white/80 px-7 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur hover:border-emerald-500/40 hover:bg-emerald-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>✓ Fixed price or custom quote</span>
              <span>✓ Shop visit or on-site</span>
              <span>✓ Saved vehicles (Garage)</span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative md:justify-self-end">
            {/* Phone mockup */}
            <div className="relative w-full max-w-md md:max-w-lg floaty">
              <div className="pointer-events-none absolute -inset-16 rounded-xl bg-emerald-500/18 blur-3xl" />
              <div className="pointer-events-none absolute -inset-28 rounded-xl bg-emerald-500/10 blur-[90px]" />

              <Image
                src="/mockup.png"
                alt="Vehicli app preview"
                width={900}
                height={900}
                priority
                className="relative z-10 h-auto w-full select-none drop-shadow-[0_30px_55px_rgba(0,0,0,0.28)]"
              />

              {/* Signature: floating “search card” (fake UI) */}
              <div className="absolute -left-2 bottom-8 z-20 w-[92%] rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-xl backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <span className="relative">
                      <span className="absolute top-1 h-2.5 w-2.5 rounded-full bg-emerald-500 motion-safe:animate-ping" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 inline-block" />
                    </span>
                    Nearby match found
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
                    2 min away
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                    Brand: BMW
                  </span>
                  <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                    Service: Brakes
                  </span>
                  <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                    Type: Shop visit
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider with route style */}
        <div className="mt-16">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>
      </div>

      <style jsx>{`
        .floaty {
          animation: floatY 4.5s ease-in-out infinite;
          will-change: transform;
        }
        @keyframes floatY {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .floaty {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
