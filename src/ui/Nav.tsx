import { useStore, SECTIONS } from "../store";
import { scrollToSection } from "../hooks/useScrollSync";
import { profile } from "../data/portfolio";

export default function Nav() {
  const section = useStore((s) => s.section);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3 text-sm text-ink"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-accent/40 font-display text-sm italic text-accent">
              ak
            </span>
            <span className="font-display text-base">Asfand Khan</span>
          </button>

          <nav className="hidden items-center gap-1 rounded-md border border-line bg-black/30 px-2 py-1.5 backdrop-blur md:flex">
            {SECTIONS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => scrollToSection(s.id)}
                className={`rounded px-3.5 py-1.5 font-mono text-xs transition ${
                  section === i ? "bg-accent/15 text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line px-4 py-2 font-mono text-xs text-ink transition hover:border-accent/50"
          >
            GitHub ↗
          </a>
        </div>
      </header>

      <div className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => scrollToSection(s.id)}
            aria-label={s.label}
            className="group relative grid place-items-center"
          >
            <span
              className={`h-2 w-2 rounded-full transition-all ${
                section === i
                  ? "scale-125 bg-accent shadow-[0_0_10px_rgba(200,168,110,0.7)]"
                  : "bg-line group-hover:bg-muted"
              }`}
            />
            <span className="pointer-events-none absolute right-5 whitespace-nowrap rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-muted opacity-0 transition group-hover:opacity-100">
              {s.label}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
