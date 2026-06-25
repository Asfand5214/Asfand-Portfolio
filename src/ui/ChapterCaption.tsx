import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../store";

const CHAPTERS = [
  { n: "01", name: "The Globe", note: "where the data lives" },
  { n: "02", name: "The Distribution", note: "noise, variance, signal" },
  { n: "03", name: "The Ascent", note: "the path so far" },
  { n: "04", name: "The Network", note: "models & methods" },
  { n: "05", name: "The Constellation", note: "selected work" },
  { n: "06", name: "Home", note: "let's talk" },
];

export default function ChapterCaption() {
  const section = useStore((s) => s.section);
  const c = CHAPTERS[section] ?? CHAPTERS[0];

  return (
    <div className="pointer-events-none fixed bottom-6 left-6 z-30 hidden md:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={c.n}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <span className="font-display text-3xl italic text-accent">{c.n}</span>
          <span className="h-8 w-px bg-line" />
          <span>
            <span className="block font-display text-base text-ink">{c.name}</span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">{c.note}</span>
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
