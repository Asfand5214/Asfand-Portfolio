import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../store";
import { projects, domainColor, GITHUB } from "../data/portfolio";

export default function ProjectModal() {
  const activeId = useStore((s) => s.activeProject);
  const setActive = useStore((s) => s.setActiveProject);
  const project = projects.find((p) => p.id === activeId);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", damping: 26, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative w-full max-w-lg overflow-hidden p-7"
          >
            <span
              className="absolute inset-x-0 top-0 h-1"
              style={{ background: domainColor[project.domain] }}
            />
            <button
              onClick={() => setActive(null)}
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition hover:text-ink"
              aria-label="Close"
            >
              ✕
            </button>

            <span
              className="font-mono text-[11px] uppercase tracking-widest"
              style={{ color: domainColor[project.domain] }}
            >
              {project.domain}
            </span>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{project.title}</h3>
            <p className="mt-4 leading-relaxed text-muted">{project.blurb}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={project.repo ? `${GITHUB}/${project.repo}` : GITHUB}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:shadow-[0_0_22px_rgba(200,168,110,0.4)]"
              >
                View on GitHub ↗
              </a>
              <button
                onClick={() => setActive(null)}
                className="rounded-md border border-line px-5 py-2.5 text-sm text-ink transition hover:bg-white/[0.04]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
