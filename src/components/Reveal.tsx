import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section";
}

/** Fades and glides content into view once it crosses into the viewport. */
export function Reveal({ children, className = "", delay = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = delay ? ({ "--delay": `${delay}ms` } as CSSProperties) : undefined;
  const classes = `reveal ${visible ? "is-visible" : ""} ${className}`.trim();

  if (as === "section") {
    return (
      <section ref={ref} style={style} className={classes}>
        {children}
      </section>
    );
  }

  return (
    <div ref={ref} style={style} className={classes}>
      {children}
    </div>
  );
}

/** Updates `--mx` and `--my` CSS custom properties for the `.spotlight-card` hover glow. */
export function trackSpotlight(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}
