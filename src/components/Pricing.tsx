const developerFeatures = [
  "10GB Log Ingestion",
  "24-Hour Retention",
  "Custom Dashboards",
  "Alerting (Slack/Discord)",
];

const proFeatures = [
  "100GB Log Ingestion",
  "7-Day Retention",
  "Advanced Team Permissions",
  "Priority Support",
];

export function Pricing() {
  return (
    <section className="relative scroll-mt-24 overflow-hidden py-24" id="pricing">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-headline text-4xl font-bold text-white md:text-5xl">Predictable Pricing</h2>
          <p className="text-on-surface-variant">
            No hidden tiers. No surprise bills. Scalable infrastructure for everyone.
          </p>
        </div>
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
          <div className="relative rounded-xl border border-primary/20 bg-surface-container p-8">
            <div className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-on-primary-container">
              Recommended
            </div>
            <div className="mb-8">
              <h3 className="font-headline text-2xl font-bold text-white">Developer</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$7</span>
                <span className="text-on-surface-variant">/month</span>
              </div>
            </div>
            <ul className="mb-10 space-y-4">
              {developerFeatures.map((item) => (
                <li key={item} className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="w-full rounded-xl bg-primary py-4 font-headline font-bold text-on-primary-container transition-transform active:scale-95"
            >
              Get Started
            </button>
          </div>
          <div className="rounded-xl border border-outline-variant/15 bg-surface-container-low p-8">
            <div className="mb-8">
              <h3 className="font-headline text-2xl font-bold text-white">Pro</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$29</span>
                <span className="text-on-surface-variant">/month</span>
              </div>
            </div>
            <ul className="mb-10 space-y-4">
              {proFeatures.map((item) => (
                <li key={item} className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm text-secondary">check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="w-full rounded-xl border border-outline-variant/30 py-4 font-headline font-bold text-white transition-all hover:bg-surface-container-high"
            >
              Get Started with Pro
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
