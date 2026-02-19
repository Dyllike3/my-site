export default function Home() {
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <header className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight">
            Dyllike3
          </h1>
          <p className="text-lg text-neutral-600">
            Projects / CS / Building things.
          </p>
        </header>

        <section className="mt-12 space-y-4">
          <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
            Projects
          </h2>

          <div className="grid gap-4">
            <a
              className="rounded-2xl border p-5 transition hover:shadow-sm"
              href="#"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-medium">Project Title</div>
                  <div className="mt-1 text-sm text-neutral-600">
                    One sentence about what it does and why it matters.
                  </div>
                </div>
                <span className="text-xs text-neutral-500">2026</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Next.js", "TypeScript", "Tailwind"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border px-2.5 py-1 text-xs text-neutral-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          </div>
        </section>

        <footer className="mt-16 text-sm text-neutral-500">
          <div className="flex gap-4">
            <a className="hover:underline" href="https://github.com/">
              GitHub
            </a>
            <a className="hover:underline" href="https://linkedin.com/">
              LinkedIn
            </a>
            <a className="hover:underline" href="mailto:you@example.com">
              Email
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
