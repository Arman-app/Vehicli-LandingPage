const posts = [
    {
      title: "Understanding Your Car's Dashboard Warning Lights",
      excerpt: "Learn what each symbol means and what to do next.",
      meta: "5 min read • Nov 15, 2023 • Maintenance",
    },
    {
      title: "5 Common Car Problems You Can Fix Yourself",
      excerpt: "Simple steps to save time and money with basic tools.",
      meta: "5 min read • Nov 15, 2023 • Maintenance",
    },
    {
      title: "The Ultimate Guide to Choosing the Right Engine Oil",
      excerpt: "How to pick the correct oil for performance and longevity.",
      meta: "8 min read • Nov 10, 2023 • Tips & Safety",
    },
  ];
  
  export default function LatestBlog() {
    return (
      <div>
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight">Latest from Our Blog</h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#00A592]" />

          <p className="mt-3 text-sm text-slate-600">
            Guides, tips, and maintenance knowledge.
          </p>
        </div>
  
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title}>
              <div className="h-44 w-full rounded-md bg-slate-100" />
              <h3 className="mt-5 text-base font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.excerpt}</p>
              <div className="mt-4 text-xs font-medium text-slate-500">
                <span className="text-brand">{p.meta.split(" • ")[0]}</span>
                {" • "}
                {p.meta.split(" • ").slice(1).join(" • ")}
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }
  