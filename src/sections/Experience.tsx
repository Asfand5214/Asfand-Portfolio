import { Section, SectionTag, Reveal } from "../ui/common";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <Section id="work">
      <SectionTag n="02">Experience</SectionTag>
      <Reveal>
        <h2 className="mb-10 max-w-xl font-display text-3xl font-semibold text-ink md:text-4xl">
          A track record of decisions, not just dashboards.
        </h2>
      </Reveal>

      <div className="relative ml-1 border-l border-line pl-8">
        {experience.map((e, i) => (
          <Reveal key={e.company + e.period} delay={i * 0.06}>
            <div className="relative mb-10 last:mb-0">
              <span
                className={`absolute -left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                  e.current
                    ? "border-accent bg-accent shadow-[0_0_14px_rgba(200,168,110,0.6)]"
                    : "border-line bg-bg"
                }`}
              />
              <div className="glass p-6 transition hover:border-accent2/30">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink">{e.role}</h3>
                  <span className="font-mono text-xs text-accent">{e.period}</span>
                </div>
                <p className="mt-1 font-mono text-sm text-accent2">
                  {e.company} <span className="text-muted">· {e.meta}</span>
                </p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent2" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
