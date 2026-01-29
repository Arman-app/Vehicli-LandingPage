

'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/blog") return pathname === "/blog" || pathname.startsWith("/blog/");
    return pathname === href;
  };

  const linkClass = (active: boolean) =>
    [
      "relative pb-1 text-sm transition",
      active ? "font-semibold text-slate-900" : "text-slate-600 hover:text-slate-900",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl text-black font-semibold tracking-tight">
          VEHICLI
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavItem href="/" label="Home" active={isActive("/")} linkClass={linkClass} />
          <NavItem href="/#services" label="Services" active={pathname === "/" } linkClass={linkClass} />
          <NavItem href="/blog" label="Blog" active={isActive("/blog")} linkClass={linkClass} />
          <NavItem href="/#contact" label="Contact" active={pathname === "/"} linkClass={linkClass} />
        </nav>

        <Link
          href="https://app.vehicli.com"
          className="rounded-sm bg-[#00A592] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          Request Mechanic
        </Link>
      </div>
    </header>
  );
}

function NavItem({
  href,
  label,
  active,
  linkClass,
}: {
  href: string;
  label: string;
  active: boolean;
  linkClass: (active: boolean) => string;
}) {
  return (
    <Link href={href} className={linkClass(active)}>
      {label}

      {/* underline سبز فقط وقتی active هست */}
      <span
        className={[
          "absolute left-0 -bottom-1 h-[2px] w-full rounded-full bg-[#00A592] transition-opacity",
          active ? "opacity-100" : "opacity-0",
        ].join(" ")}
        aria-hidden
      />
    </Link>
  );
}
