import { Reveal } from "../ui/common";
import { profile } from "../data/portfolio";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: "Asfand5214", href: profile.links.github },
  { label: "LinkedIn", value: "muhammad-asfand-khan", href: profile.links.linkedin },
];

export default function Contact() {
  return (
    <section
      id="contact"
      data-section="contact"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-28 md:px-10"
    >
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">// let&apos;s build</p>
        <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-ink md:text-6xl">
          Have data that needs to become a <span className="glow-text">decision</span>?
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted">
          I&apos;m open to data science & ML roles and collaborations. The fastest
          way to reach me is email — I reply quickly.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-9 inline-flex rounded-md bg-accent px-7 py-3.5 text-sm font-semibold text-black transition hover:shadow-[0_0_28px_rgba(200,168,110,0.45)]"
        >
          {profile.email}
        </a>

        <div className="mt-14 grid max-w-2xl gap-px overflow-hidden rounded-2xl border border-line sm:grid-cols-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-panel/40 p-5 transition hover:bg-white/[0.04]"
            >
              <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {l.label}
              </div>
              <div className="mt-1 truncate text-sm text-ink group-hover:text-accent">
                {l.value} ↗
              </div>
            </a>
          ))}
        </div>
      </Reveal>

      <footer className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
        <span>© 2026 Muhammad Asfand Khan</span>
        <span>Data Scientist & Engineer · Remote</span>
      </footer>
    </section>
  );
}
