import { useEffect } from "react";
import Lenis from "lenis";
import { useStore, SECTIONS } from "../store";

let lenisInstance: Lenis | null = null;

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: 0, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function useScrollSync() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 1 });
    lenisInstance = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const { setScroll } = useStore.getState();
    lenis.on("scroll", ({ scroll, limit }: { scroll: number; limit: number }) => {
      setScroll(limit > 0 ? Math.min(scroll / limit, 1) : 0);
    });

    let pending = false;
    const onMove = (e: PointerEvent) => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        useStore.getState().setMouse(
          (e.clientX / window.innerWidth) * 2 - 1,
          -((e.clientY / window.innerHeight) * 2 - 1)
        );
        pending = false;
      });
    };
    window.addEventListener("pointermove", onMove);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.section;
            const idx = SECTIONS.findIndex((s) => s.id === id);
            if (idx >= 0) useStore.getState().setSection(idx);
          }
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll("[data-section]").forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      observer.disconnect();
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}
