



import Navbar from "@/components/landing/Navbar/Navbar";
import Footer from "@/components/landing/Footer/Footer";
import Link from "next/link";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  minutes: number;
  date: string;
};

const CATEGORIES = [
  "Car Problems",
  "Maintenance",
  "Price & Cost",
  "Parts Comparison",
  "Tips & Safety",
];

const POSTS: Post[] = [
  {
    slug: "dashboard-warning-lights",
    title: "Understanding Your Car’s Dashboard Warning Lights",
    excerpt:
      "Don’t ignore those glowing symbols. Learn what each warning light means and what to do next to keep your car safe.",
    category: "Tips & Safety",
    minutes: 7,
    date: "Nov 15, 2023",
  },
  {
    slug: "common-car-problems",
    title: "5 Common Car Problems You Can Fix Yourself",
    excerpt:
      "Save money by tackling these simple car issues with basic tools and a little know-how.",
    category: "Car Problems",
    minutes: 5,
    date: "Nov 10, 2023",
  },
  {
    slug: "choose-engine-oil",
    title: "The Ultimate Guide to Choosing the Right Engine Oil",
    excerpt:
      "Picking the correct oil is crucial for engine health and longevity.",
    category: "Maintenance",
    minutes: 8,
    date: "Nov 12, 2023",
  },
  {
    slug: "brake-pad-replacement-cost",
    title: "How Much Does a Brake Pad Replacement Cost?",
    excerpt:
      "Get a clear breakdown of brake pad replacement costs and what factors influence the final price.",
    category: "Price & Cost",
    minutes: 6,
    date: "Nov 14, 2023",
  },
  {
    slug: "diy-repair-vs-pro",
    title: "DIY vs. Professional: When to Repair Your Car Yourself",
    excerpt:
      "Deciding between DIY and a mechanic can save you time and money.",
    category: "Car Problems",
    minutes: 7,
    date: "Oct 28, 2023",
  },
  {
    slug: "top-maintenance-tips",
    title: "Top 10 Essential Car Maintenance Tips for Beginners",
    excerpt:
      "Keep your car running smoothly with these easy-to-follow maintenance tips.",
    category: "Maintenance",
    minutes: 10,
    date: "Oct 18, 2023",
  },
];

export default function BlogPage() {
  const featured = POSTS[0];
  const rest = POSTS.slice(1);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* search */}
        <div className="flex items-center gap-3">
          <SearchIcon />
          <input
            className="w-full border-b border-slate-200 bg-transparent py-2 text-sm outline-none placeholder:text-slate-400 focus:border-[#00A592]"
            placeholder="Search car problems or tips..."
          />
        </div>

        {/* categories */}
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className="text-slate-500 hover:text-[#00A592]"
            >
              {c}
            </button>
          ))}
        </div>

        {/* ===== FEATURED (same wireframe layout) ===== */}
        <section className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          {/* image placeholder */}
          <div className="aspect-[16/9] w-full bg-slate-100" />

          <div className="flex flex-col justify-center">
            <Link href={`/blog/${featured.slug}`}>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900 hover:text-[#00A592]">
                {featured.title}
              </h1>
            </Link>

            <p className="mt-4 text-base leading-7 text-slate-600">
              {featured.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span>{featured.minutes} min read</span>
              <span>•</span>
              <span>{featured.date}</span>
              <span className="font-semibold text-[#00A592]">
                {featured.category}
              </span>
            </div>

            <Link
              href={`/blog/${featured.slug}`}
              className="mt-6 inline-flex w-fit text-sm font-semibold text-[#00A592] hover:underline"
            >
              Read more →
            </Link>
          </div>
        </section>

        {/* ===== GRID POSTS (same wireframe, no cards) ===== */}
        <section className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <article key={p.slug}>
              <div className="aspect-[16/10] w-full bg-slate-100" />

              <Link href={`/blog/${p.slug}`}>
                <h2 className="mt-4 text-lg font-semibold text-slate-900 hover:text-[#00A592]">
                  {p.title}
                </h2>
              </Link>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {p.excerpt}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span>{p.minutes} min read</span>
                <span>•</span>
                <span>{p.date}</span>
                <span className="font-semibold text-[#00A592]">
                  {p.category}
                </span>
              </div>
            </article>
          ))}
        </section>

        {/* pagination */}
        <div className="mt-16 flex justify-center gap-6 text-sm">
          <button className="text-slate-400 hover:text-[#00A592]">1</button>
          <button className="font-semibold text-[#00A592]">2</button>
          <button className="text-slate-400 hover:text-[#00A592]">3</button>
        </div>
      </main>

      <Footer />
    </div>
  );
}

/* ---------- icon ---------- */

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-400">
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
