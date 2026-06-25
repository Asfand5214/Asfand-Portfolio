import { motion } from "framer-motion";
import { profile, stats } from "../data/portfolio";
import { CountUp, Magnetic } from "../ui/motionbits";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      id="hero"
      data-section="hero"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 md:px-10"
    >
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-muted"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          Available for data & ML roles
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.32 }}
          className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl"
        >
          Muhammad
          <br />
          Asfand <span className="glow-text">Khan</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.46 }}
          className="mt-5 text-sm uppercase tracking-[0.25em] text-accent2 sm:text-[15px]"
        >
          {profile.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.56 }}
          className="mt-4 max-w-xl text-lg leading-relaxed text-muted"
        >
          {profile.tagline} 3+ years of experimentation, applied statistics, and
          geospatial ML — read in significance, shipped as decisions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <button
              onClick={() => scrollTo("projects")}
              className="group rounded-md bg-accent px-6 py-3 text-sm font-semibold text-black transition hover:shadow-[0_0_28px_rgba(200,168,110,0.45)]"
            >
              Explore the work →
            </button>
          </Magnetic>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line px-6 py-3 text-sm font-medium text-ink transition hover:border-accent2/60 hover:bg-white/[0.03]"
          >
            GitHub
          </a>
          <button
            onClick={() => scrollTo("contact")}
            className="rounded-md border border-line px-6 py-3 text-sm font-medium text-ink transition hover:border-accent2/60 hover:bg-white/[0.03]"
          >
            Contact
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-12 grid max-w-lg grid-cols-2 gap-5 sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div key={s.label}>
              <div className="font-display text-2xl font-semibold text-ink">
                <CountUp value={s.value} delay={1 + i * 0.12} />
              </div>
              <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
      >
        <span className="inline-block animate-bounce">scroll</span>
      </motion.div>
    </section>
  );
}
