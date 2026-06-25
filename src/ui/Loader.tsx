import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../store";

export default function Loader() {
  const ready = useStore((s) => s.ready);
  const [progress, setProgress] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    // ease toward 90% on its own, then snap to 100 once the scene is ready
    const t = setInterval(() => {
      setProgress((p) => (p < 90 ? p + (90 - p) * 0.08 + 0.6 : p));
    }, 60);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (ready) {
      setProgress(100);
      const t = setTimeout(() => setHide(true), 650);
      return () => clearTimeout(t);
    }
  }, [ready]);

  return (
    <AnimatePresence>
      {!hide && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] grid place-items-center bg-bg"
        >
          <div className="w-[min(80vw,360px)] text-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6 font-display text-2xl italic text-ink"
            >
              Asfand Khan
            </motion.div>
            <div className="h-px w-full overflow-hidden bg-line">
              <motion.div
                className="h-full bg-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 text-xs uppercase tracking-[0.3em] text-muted">
              {Math.round(progress)}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
