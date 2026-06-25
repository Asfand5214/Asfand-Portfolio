import { Section, SectionTag, Reveal } from "../ui/common";
import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionTag n="04">Capabilities</SectionTag>
      <Reveal>
        <h2 className="mb-10 max-w-2xl font-display text-3xl font-semibold text-ink md:text-4xl">
          The toolkit — from hypothesis to production pipeline.
        </h2>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.06}>
            <div className="glass h-full p-6 transition hover:border-accent/30">
              <h3 className="font-display text-base font-semibold text-ink">{g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="chip">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
