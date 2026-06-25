import { Section, SectionTag, Reveal } from "../ui/common";
import { projects, domainColor } from "../data/portfolio";
import { useStore } from "../store";

export default function Projects() {
  const setActive = useStore((s) => s.setActiveProject);
  const setHover = useStore((s) => s.setHoverProject);
  const hover = useStore((s) => s.hoverProject);

  return (
    <Section id="projects">
      <SectionTag n="03">Selected Work</SectionTag>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <h2 className="max-w-2xl font-display text-3xl font-medium leading-[1.05] text-ink md:text-5xl">
            An index of things I&apos;ve built.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-xs text-sm text-muted">
            {projects.length} projects across data engineering, geospatial, ML,
            NLP, and experimentation. Hover to preview — select to open.
          </p>
        </Reveal>
      </div>

      <div className="border-b border-line">
        {projects.map((p, i) => {
          const color = domainColor[p.domain];
          const dim = hover && hover !== p.id;
          return (
            <Reveal key={p.id} delay={(i % 4) * 0.04}>
              <button
                onMouseEnter={() => setHover(p.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setActive(p.id)}
                className={`group block w-full border-t border-line py-6 text-left transition-opacity duration-300 ${
                  dim ? "opacity-45" : "opacity-100"
                }`}
              >
                <div className="flex items-baseline gap-5 md:gap-8">
                  <span className="w-7 shrink-0 font-display text-sm italic text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl font-medium leading-tight text-ink transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent md:text-4xl">
                    {p.title}
                  </h3>
                  <span className="ml-auto hidden items-center gap-2 whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-muted sm:flex">
                    <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                    {p.domain}
                  </span>
                  <span className="shrink-0 text-lg text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    ↗
                  </span>
                </div>

                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-3 pl-12 pt-4 md:flex-row md:items-end md:justify-between">
                      <p className="max-w-xl text-sm leading-relaxed text-muted">{p.blurb}</p>
                      <div className="flex flex-wrap gap-2">
                        {p.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
