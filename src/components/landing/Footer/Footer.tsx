export default function Footer() {
  return (
    <footer id="contact" className="bg-[#002420] text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold">VEHICLI</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Mobile car repair designed for modern drivers. Fast diagnosis, trusted mechanics.
            </p>
          </div>

          <div className="md:justify-self-end">
            <div className="text-sm font-semibold text-brand">Categories</div>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>Car Problems</li>
              <li>Maintenance</li>
              <li>Price & Cost</li>
              <li>Parts Comparison</li>
              <li>Tips & Safety</li>
            </ul>
          </div>

          <div className="md:justify-self-end">
            <div className="text-sm font-semibold text-brand">Company</div>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="mt-5 h-px w-full bg-white/10" />
        <div className="mt-6 text-xs text-white/50">
          © {new Date().getFullYear()} VEHICLI — All rights reserved.
        </div>
      </div>
    </footer>
  );
}
