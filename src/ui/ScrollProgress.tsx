import { useStore } from "../store";

export default function ScrollProgress() {
  const scroll = useStore((s) => s.scroll);
  return (
    <div className="fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent">
      <div
        className="h-full origin-left bg-gradient-to-r from-accent2 to-accent"
        style={{ transform: `scaleX(${scroll})` }}
      />
    </div>
  );
}
