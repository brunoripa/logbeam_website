export function Features() {
  return (
    <section className="scroll-mt-24 bg-surface-container-low py-24" id="features">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="group relative overflow-hidden rounded-xl bg-surface-container-highest p-12 md:col-span-3 lg:col-span-2">
            <div className="relative z-10">
              <span className="material-symbols-outlined mb-6 text-4xl text-primary">history</span>
              <h3 className="mb-4 font-headline text-3xl font-bold text-white">
                Transparent/short term log retention
              </h3>
              <p className="max-w-md text-lg text-on-surface-variant">
                High-speed storage for what matters now. Choose 6-24h retention to keep things clean and
                cost-effective.
              </p>
            </div>
            <div className="absolute right-0 top-0 hidden p-8 opacity-20 transition-opacity group-hover:opacity-40 sm:block">
              <span
                className="material-symbols-outlined text-[120px] text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                timer
              </span>
            </div>
          </div>
          <div className="rounded-xl bg-surface-container-high p-8">
            <span className="material-symbols-outlined mb-6 text-3xl text-tertiary">search</span>
            <h3 className="mb-2 font-headline text-xl font-bold text-white">Easy Search Engine</h3>
            <p className="text-on-surface-variant">
              Instant, powerful search without the complex query language.
            </p>
          </div>
          <div className="group flex items-center justify-between rounded-xl bg-surface-container-highest p-8 md:col-span-3">
            <div className="max-w-2xl">
              <h3 className="mb-2 font-headline text-2xl font-bold text-white">
                Simple integration via restful api
              </h3>
              <p className="text-on-surface-variant">
                Send logs from any stack with a standard HTTP POST request. Zero dependencies required.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-outline-variant/15 bg-surface-container-low">
                <span className="material-symbols-outlined text-on-surface-variant">api</span>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-outline-variant/15 bg-surface-container-low">
                <span className="material-symbols-outlined text-on-surface-variant">send</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
