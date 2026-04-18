export function NavBar() {
  return (
    <nav className="fixed top-0 z-50 w-full bg-[#131313]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-4">
        <div className="flex items-center gap-8">
          <a className="font-headline text-2xl font-bold tracking-tighter text-white" href="#">
            Logbeam
          </a>
          <div className="hidden items-center gap-6 md:flex">
            <a
              className="font-headline font-bold tracking-tight text-[#00F0FF] transition-all duration-300"
              href="#features"
            >
              Features
            </a>
            <a
              className="font-headline tracking-tight text-zinc-400 transition-all duration-300 hover:text-[#00F0FF]"
              href="#pricing"
            >
              Pricing
            </a>
            <a
              className="font-headline tracking-tight text-zinc-400 transition-all duration-300 hover:text-[#00F0FF]"
              href="#docs"
            >
              Docs
            </a>
            <a
              className="font-headline tracking-tight text-zinc-400 transition-all duration-300 hover:text-[#00F0FF]"
              href="#"
            >
              Changelog
            </a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="font-headline tracking-tight text-zinc-400 transition-all duration-300 hover:text-white"
          >
            Sign In
          </button>
          <button
            type="button"
            className="rounded-lg bg-gradient-to-br from-primary to-secondary-dim px-6 py-2 font-headline font-bold text-on-primary-container transition-transform duration-200 active:scale-95"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
