import { useEffect, useRef, useState, type ReactNode } from "react";

// animate a leading number up from 0, preserving any suffix ("3+", "15", "∞")
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const m = value.match(/^(\d+)(.*)$/);
  const [text, setText] = useState(m ? "0" + m[2] : value);

  useEffect(() => {
    if (!m) return;
    const target = parseInt(m[1], 10);
    const suffix = m[2];
    const dur = 1100;
    let raf = 0;
    let startT = 0;
    const tick = (t: number) => {
      if (!startT) startT = t + delay * 1000;
      const e = Math.min(Math.max((t - startT) / dur, 0), 1);
      const ease = 1 - Math.pow(1 - e, 3);
      setText(Math.round(ease * target) + suffix);
      if (e < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <>{text}</>;
}

// gentle magnetic pull toward the cursor on hover
export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setT({
          x: (e.clientX - (r.left + r.width / 2)) * strength,
          y: (e.clientY - (r.top + r.height / 2)) * strength,
        });
      }}
      onPointerLeave={() => setT({ x: 0, y: 0 })}
      style={{
        transform: `translate(${t.x}px, ${t.y}px)`,
        transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1)",
        display: "inline-block",
      }}
    >
      {children}
    </div>
  );
}
