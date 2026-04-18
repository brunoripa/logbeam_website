export function Hero() {
  return (
    <main className="relative overflow-hidden pb-24 pt-32">
      <div className="hero-glow absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant/15 bg-surface-container-highest px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-tertiary" />
            <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              v2.4 is now live
            </span>
          </div>
          <h1 className="font-headline text-6xl font-bold leading-[0.95] tracking-tighter text-white md:text-7xl">
            Simple, fast, reliable logs — <span className="gradient-text">nothing else</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">
            Designed for the architectural void. Zero configuration logging infrastructure that lives in
            your terminal and thrives in production.
          </p>
          <div className="flex flex-col gap-4 pt-4 sm:flex-row">
            <div className="relative max-w-sm flex-1">
              <input
                className="w-full rounded-xl border border-outline-variant/15 bg-surface-container-lowest px-6 py-4 text-on-surface transition-all focus:border-transparent focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="Enter your email"
                type="email"
                name="email"
                autoComplete="email"
              />
              <button
                type="button"
                className="absolute bottom-2 right-2 top-2 rounded-lg bg-primary px-4 text-sm font-bold text-on-primary-container transition-all hover:brightness-110"
              >
                Join Waitlist
              </button>
            </div>
          </div>
        </div>
        <div className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-xl border-t border-primary/20 bg-surface-container-high shadow-2xl">
            <div className="flex items-center gap-2 bg-surface-container-highest px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-error-dim" />
                <div className="h-2.5 w-2.5 rounded-full bg-secondary" />
                <div className="h-2.5 w-2.5 rounded-full bg-primary" />
              </div>
              <span className="ml-4 font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
                quick-start.sh
              </span>
            </div>
            <div className="overflow-x-auto p-6 font-mono text-sm leading-relaxed">
              <div className="mb-2 flex gap-3">
                <span className="text-secondary">$</span>
                <code className="text-on-surface">curl -X POST https://api.logbeam.com/v1/ingest \</code>
              </div>
              <div className="mb-2 flex gap-3">
                <span className="text-transparent">$</span>
                <code className="text-on-surface">
                  -H &quot;Authorization: Bearer <span className="text-tertiary-fixed-dim">LOGBEAM_KEY</span>&quot; \
                </code>
              </div>
              <div className="flex gap-3">
                <span className="text-transparent">$</span>
                <code className="text-on-surface">
                  {`-d '{ "event": "app_init", "level": "`}
                  <span className="text-primary-fixed-dim">info</span>
                  {`" }'`}
                </code>
              </div>
              <div className="mt-6 border-t border-outline-variant/15 pt-4">
                <span className="mb-2 block text-[10px] uppercase tracking-widest text-on-surface-variant">
                  Response
                </span>
                <code className="text-primary-fixed">{`{"status": "ok", "latency": "14ms"}`}</code>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-8 -right-8 -z-10 h-48 w-48 rounded-full bg-secondary/10 blur-[60px]" />
        </div>
      </div>
    </main>
  );
}
