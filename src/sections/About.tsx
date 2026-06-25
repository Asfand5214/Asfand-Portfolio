import { Section, SectionTag, Reveal } from "../ui/common";
import { profile, education, certifications } from "../data/portfolio";

const philosophy = [
  "Start from the decision, not the dataset — pick the metric that moves it.",
  "Respect uncertainty: variance, effect size, and trade-offs over point estimates.",
  "Make AI accelerate the work without quietly compromising the rigor.",
];

export default function About() {
  return (
    <Section id="about">
      <SectionTag n="01">About</SectionTag>
      <div className="grid gap-8 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="glass p-7 md:p-9">
            <p className="text-lg leading-relaxed text-ink/90">{profile.blurb}</p>
            <div className="my-7 hairline" />
            <ul className="space-y-3">
              {philosophy.map((p) => (
                <li key={p} className="flex gap-3 text-muted">
                  <span className="mt-1 font-mono text-accent">▹</span>
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="md:col-span-2 space-y-6">
          <Reveal delay={0.1}>
            <div className="glass p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent2">Education</h3>
              <p className="mt-3 font-display text-lg font-semibold text-ink">{education.degree}</p>
              <p className="text-sm text-muted">{education.school}</p>
              <p className="font-mono text-xs text-muted">{education.period}</p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="glass p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent2">
                Certifications
              </h3>
              <ul className="mt-3 space-y-3">
                {certifications.map((c) => (
                  <li key={c.title} className="border-l border-line pl-3">
                    <p className="text-sm font-medium text-ink">{c.title}</p>
                    <p className="font-mono text-[11px] text-muted">
                      {c.issuer} · {c.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
