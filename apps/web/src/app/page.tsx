export default function HomePage() {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-linear-to-b pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 from-white to-transparent"
      />
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <a
          aria-label="Formora home"
          className="focus-visible:outline-formora-teal flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
          href="/"
        >
          <span className="bg-formora-ink grid size-10 place-items-center rounded-xl text-sm font-bold tracking-tight text-white">
            F
          </span>
          <span className="text-lg font-semibold tracking-tight">Formora</span>
        </a>
        <a
          className="border-formora-border text-formora-ink hover:border-formora-teal hover:text-formora-teal focus-visible:outline-formora-teal rounded-full border bg-white px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2"
          href="/api-docs"
        >
          API docs
        </a>
      </header>

      <section className="mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-3xl">
          <p className="border-formora-border text-formora-muted mb-5 inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wide">
            <span className="bg-formora-teal size-2 rounded-full" />
            Project foundation
          </p>
          <h1 className="text-formora-ink max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl sm:leading-[1.08]">
            A stronger foundation for your next chapter.
          </h1>
          <p className="text-formora-muted mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
            Formora’s responsive web workspace is ready for future product
            features, with shared UI, server-side integrations, and documented
            APIs in place.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              className="bg-formora-teal focus-visible:outline-formora-teal inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2"
              href="/api-docs"
            >
              Explore API documentation
              <span aria-hidden="true" className="ml-2">
                &rarr;
              </span>
            </a>
            <a
              className="border-formora-border text-formora-ink hover:border-formora-ink focus-visible:outline-formora-teal inline-flex min-h-12 items-center justify-center rounded-xl border bg-white px-5 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2"
              href="/api/openapi.json"
              rel="noreferrer"
              target="_blank"
            >
              View OpenAPI spec
            </a>
          </div>
          <div className="border-formora-border mt-16 grid max-w-2xl gap-3 border-t pt-6 sm:grid-cols-3">
            <p className="text-formora-muted text-sm leading-6">
              <span className="text-formora-ink mb-1 block font-semibold">
                Responsive by default
              </span>
              Ready to grow from mobile to desktop.
            </p>
            <p className="text-formora-muted text-sm leading-6">
              <span className="text-formora-ink mb-1 block font-semibold">
                Type-safe foundation
              </span>
              Shared TypeScript and validation tooling.
            </p>
            <p className="text-formora-muted text-sm leading-6">
              <span className="text-formora-ink mb-1 block font-semibold">
                Future-ready
              </span>
              Product features remain intentionally unbuilt.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-formora-border text-formora-muted mx-auto w-full max-w-6xl border-t px-5 py-5 text-xs sm:px-8">
        Formora foundation
      </footer>
    </main>
  );
}
