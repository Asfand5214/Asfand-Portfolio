import { create } from "zustand";

type Store = {
  scroll: number; // 0..1 progress through the whole page
  section: number; // index of the section in view (0 = hero)
  mouse: { x: number; y: number };
  activeProject: string | null;
  hoverProject: string | null;
  ready: boolean;

  setScroll: (v: number) => void;
  setSection: (v: number) => void;
  setMouse: (x: number, y: number) => void;
  setActiveProject: (id: string | null) => void;
  setHoverProject: (id: string | null) => void;
  setReady: (v: boolean) => void;
};

export const useStore = create<Store>((set) => ({
  scroll: 0,
  section: 0,
  mouse: { x: 0, y: 0 },
  activeProject: null,
  hoverProject: null,
  ready: false,
  setScroll: (v) => set({ scroll: v }),
  setSection: (v) => set({ section: v }),
  setMouse: (x, y) => set({ mouse: { x, y } }),
  setActiveProject: (id) => set({ activeProject: id }),
  setHoverProject: (id) => set({ hoverProject: id }),
  setReady: (v) => set({ ready: v }),
}));

export const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
