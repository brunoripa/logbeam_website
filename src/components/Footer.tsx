export function Footer() {
  return (
    <footer className="scroll-mt-24 bg-[#0e0e0e] pb-12 pt-24" id="docs">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-8 md:grid-cols-4">
        <div className="col-span-1">
          <span className="mb-4 block font-headline text-xl font-bold text-white">Logbeam</span>
          <p className="font-body text-sm leading-relaxed text-zinc-500">
            Building the next generation of observability infrastructure for the modern engineering stack.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-bold text-white">Resources</h4>
          <div className="flex flex-col gap-2">
            <a className="text-sm text-zinc-500 transition-all hover:text-[#00F0FF]" href="#">
              Documentation
            </a>
            <a className="text-sm text-zinc-500 transition-all hover:text-[#00F0FF]" href="#">
              API Reference
            </a>
            <a className="text-sm text-zinc-500 transition-all hover:text-[#00F0FF]" href="#">
              Status
            </a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-bold text-white">Legal</h4>
          <div className="flex flex-col gap-2">
            <a className="text-sm text-zinc-500 transition-all hover:text-[#00F0FF]" href="#">
              Privacy Policy
            </a>
            <a className="text-sm text-zinc-500 transition-all hover:text-[#00F0FF]" href="#">
              Terms of Service
            </a>
            <a className="text-sm text-zinc-500 transition-all hover:text-[#00F0FF]" href="#">
              Security
            </a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 font-headline font-bold text-white">Newsletter</h4>
          <div className="flex gap-2">
            <input
              className="w-full rounded-lg border-none bg-[#131313] px-4 py-2 text-xs focus:ring-1 focus:ring-primary"
              placeholder="Updates..."
              type="email"
              name="newsletter"
              autoComplete="email"
            />
            <button
              type="button"
              className="rounded-lg bg-primary-container/20 px-3 py-2 text-primary"
              aria-label="Subscribe"
            >
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-24 max-w-7xl border-t border-zinc-800/50 px-8 pt-8">
        <p className="font-body text-sm text-zinc-500">© 2026 Logbeam Systems. Built for the architectural void.</p>
      </div>
    </footer>
  );
}
