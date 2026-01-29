

import Navbar from "@/components/landing/Navbar/Navbar";
import Footer from "@/components/landing/Footer/Footer";
import Link from "next/link";

type FAQ = { q: string; a: string };
type Post = {
  slug: string;
  title: string;
  author: string;
  date: string;
  minutes: number;
  category: string;
};

const POST: Post = {
  slug: "dashboard-warning-lights",
  title: "Understanding Your Car’s Dashboard Warning Lights",
  author: "John Doe",
  date: "Nov 15, 2023",
  minutes: 7,
  category: "Tips & Safety",
};

const QUICK = [
  "Yellow lights: Low oil pressure, engine overheating, battery issues.",
  "Danger level: High — address immediately to prevent further damage.",
  "Estimated cost range: $50 – $800+ depending on the specific issue.",
];

const FAQS: FAQ[] = [
  {
    q: "What should I do if my check engine light comes on?",
    a: "Check if it’s flashing. If flashing, stop driving and get help. If steady, drive carefully and schedule a diagnostic soon.",
  },
  {
    q: "Can I drive with the oil pressure light on?",
    a: "Not recommended. Low oil pressure can cause severe engine damage very quickly.",
  },
  {
    q: "How often should I check my car’s fluids?",
    a: "A quick check monthly is a good baseline (oil, coolant, brake fluid, washer fluid).",
  },
];

const RELATED: Post[] = [
  {
    slug: "common-car-problems",
    title: "5 Common Car Problems You Can Fix Yourself",
    author: "Jane Doe",
    date: "Nov 10, 2023",
    minutes: 5,
    category: "Maintenance",
  },
  {
    slug: "choose-engine-oil",
    title: "The Ultimate Guide to Choosing the Right Engine Oil",
    author: "John Doe",
    date: "Nov 12, 2023",
    minutes: 8,
    category: "Tips & Safety",
  },
];

export default function BlogPostPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="aspect-[16/7] w-full bg-slate-100" />

        <h1 className="mt-8 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {POST.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>By {POST.author}</span>
          <span className="text-slate-300">•</span>
          <span>{POST.date}</span>
          <span className="text-slate-300">•</span>
          <span>{POST.minutes} min read</span>
          <span className="text-slate-300">•</span>
          <span className="font-semibold text-[#00A592]">{POST.category}</span>
        </div>

        <div className="mt-8 border-l-2 border-[#00A592] bg-[#00A592]/5 px-5 py-4">
          <div className="text-sm font-semibold text-slate-900">
            Quick Diagnosis Summary
          </div>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {QUICK.map((x) => (
              <li key={x} className="flex gap-2">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A592]" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* content */}
        <article className="prose prose-slate mt-10 max-w-none">
          <p>
            Dashboard warning lights are your car’s way of communicating with you. Ignoring them can lead to bigger problems and costly repairs.
            Understanding what each light signifies is crucial for maintaining your vehicle’s health and your safety on the road.
          </p>

          <h2>Common Warning Lights and Their Meanings</h2>
          <ul>
            <li><strong>Check Engine Light:</strong> Usually indicates anything from a loose gas cap to a serious engine malfunction.</li>
            <li><strong>Oil Pressure Warning:</strong> Low oil pressure — stop and check immediately.</li>
            <li><strong>Battery Warning:</strong> Charging system issue (alternator, battery, wiring).</li>
            <li><strong>Brake System Warning:</strong> Low brake fluid, worn pads, or ABS issue.</li>
          </ul>

          <p>
            Always consult your vehicle’s owner’s manual for specific details regarding your vehicle’s warning lights.
            When in doubt, it’s always best to seek professional help.
          </p>
        </article>

        <div className="mt-12 bg-[#00A592]/10 px-6 py-8">
          <div className="text-lg font-semibold text-slate-900">
            Need a Mechanic Now?
          </div>
          <div className="mt-2 text-sm text-slate-600">
            Get expert help delivered to your location.
          </div>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#00A592] hover:underline"
          >
            Request a mechanic <span aria-hidden>→</span>
          </a>
        </div>

        <div className="mt-14">
          <h3 className="text-lg font-semibold text-slate-900">
            Frequently Asked Questions
          </h3>

          <div className="mt-6 divide-y divide-slate-200">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-slate-900">
                  {f.q}
                  <span className="text-slate-400 transition-transform group-open:rotate-180">
                    ⌄
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* related posts (wireframe structure, no cards) */}
        <div className="mt-14">
          <h3 className="text-lg font-semibold text-slate-900">Related Posts</h3>

          <div className="mt-8 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {RELATED.map((p) => (
              <article key={p.slug}>
                <div className="aspect-[16/10] w-full bg-slate-100" />

                <Link href={`/blog/${p.slug}`}>
                  <div className="mt-4 text-base font-semibold text-slate-900 hover:text-[#00A592]">
                    {p.title}
                  </div>
                </Link>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span>{p.minutes} min read</span>
                  <span className="text-slate-300">•</span>
                  <span>{p.date}</span>
                  <span className="text-slate-300">•</span>
                  <span className="font-semibold text-[#00A592]">{p.category}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
